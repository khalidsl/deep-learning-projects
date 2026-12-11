import json
import os
import shutil
import tempfile
from contextlib import asynccontextmanager
from io import BytesIO
from pathlib import Path
from typing import Annotated
from urllib.parse import urlparse
from urllib.request import Request, urlopen

import torch
from torch import nn
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps, UnidentifiedImageError
from torchvision import models, transforms

HERE = Path(__file__).resolve().parent
METADATA = json.loads((HERE / "classes.json").read_text(encoding="utf-8"))
CLASSES: list[str] = METADATA["classes"]
IMAGE_SIZE = int(METADATA["image_size"])
MAX_UPLOAD_BYTES = 10 * 1024 * 1024
MAX_IMAGE_PIXELS = 20_000_000

if len(CLASSES) != 38 or len(set(CLASSES)) != len(CLASSES):
    raise ValueError("classes.json doit contenir exactement 38 classes distinctes.")

preprocess = transforms.Compose(
    [
        transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=METADATA["imagenet_mean"],
            std=METADATA["imagenet_std"],
        ),
    ]
)

model: nn.Module | None = None


def resolve_checkpoint() -> Path:
    configured_path = os.environ.get("PLANTVILLAGE_MODEL_PATH")
    default_path = HERE.parent / "plantvillage_vit_b16.pth"
    checkpoint_path = Path(configured_path) if configured_path else default_path

    if checkpoint_path.is_file():
        return checkpoint_path

    model_url = os.environ.get("PLANTVILLAGE_MODEL_URL")
    if not model_url:
        raise FileNotFoundError(
            "Modèle PlantVillage absent. Placez plantvillage_vit_b16.pth "
            "à la racine du dépôt pour le développement local ou configurez "
            "PLANTVILLAGE_MODEL_URL pour le déploiement."
        )
    if urlparse(model_url).scheme != "https":
        raise ValueError("PLANTVILLAGE_MODEL_URL doit utiliser HTTPS.")

    destination = checkpoint_path
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary_path: Path | None = None
    headers = {"User-Agent": "plantvillage-inference-api"}
    token = os.environ.get("HF_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"

    try:
        request = Request(model_url, headers=headers)
        with urlopen(request, timeout=120) as response:
            with tempfile.NamedTemporaryFile(
                dir=destination.parent,
                prefix=f"{destination.name}.",
                suffix=".download",
                delete=False,
            ) as temporary_file:
                temporary_path = Path(temporary_file.name)
                shutil.copyfileobj(response, temporary_file)
        if temporary_path.stat().st_size == 0:
            raise OSError("Le fichier modèle téléchargé est vide.")
        temporary_path.replace(destination)
    finally:
        if temporary_path is not None and temporary_path.exists():
            temporary_path.unlink()

    return destination


def load_model() -> nn.Module:
    checkpoint_path = resolve_checkpoint()
    checkpoint = torch.load(
        checkpoint_path,
        map_location="cpu",
        weights_only=True,
    )
    if not isinstance(checkpoint, dict):
        raise TypeError("Le checkpoint doit contenir un state_dict PyTorch.")

    if "state_dict" in checkpoint:
        expected_metadata = {
            "architecture": "vit_b_16",
            "classes": CLASSES,
            "image_size": IMAGE_SIZE,
            "mean": METADATA["imagenet_mean"],
            "std": METADATA["imagenet_std"],
        }
        for key, expected_value in expected_metadata.items():
            if checkpoint.get(key) != expected_value:
                raise ValueError(f"Métadonnées incompatibles dans le checkpoint : {key}.")
        checkpoint = checkpoint["state_dict"]
        if not isinstance(checkpoint, dict):
            raise TypeError("La clé state_dict du checkpoint doit contenir un dictionnaire.")

    network = models.vit_b_16(weights=None)
    network.heads.head = nn.Linear(network.heads.head.in_features, len(CLASSES))
    network.load_state_dict(checkpoint, strict=True)
    network.eval()
    return network


@asynccontextmanager
async def lifespan(_: FastAPI):
    global model
    model = load_model()
    yield
    model = None


app = FastAPI(
    title="Classification des maladies des plantes",
    version="1.0.0",
    lifespan=lifespan,
)

origins = [
    origin.strip()
    for origin in os.environ.get("CORS_ORIGINS", "*").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, object]:
    if model is None:
        raise HTTPException(status_code=503, detail="Le modèle n'est pas chargé.")
    return {"status": "ok", "classes": len(CLASSES), "image_size": IMAGE_SIZE}


@app.get("/")
def root() -> dict[str, str]:
    return {
        "service": "PlantVillage ViT-B/16",
        "health": "/health",
        "prediction": "POST /predict",
        "documentation": "/docs",
    }


@app.post("/predict")
async def predict(file: Annotated[UploadFile, File(...)]) -> dict[str, object]:
    if model is None:
        raise HTTPException(status_code=503, detail="Le modèle n'est pas chargé.")

    data = await file.read(MAX_UPLOAD_BYTES + 1)
    if not data:
        raise HTTPException(status_code=400, detail="Le fichier image est vide.")
    if len(data) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=413,
            detail="L'image dépasse la limite de 10 Mo.",
        )

    try:
        with Image.open(BytesIO(data)) as image:
            if image.width * image.height > MAX_IMAGE_PIXELS:
                raise HTTPException(
                    status_code=413,
                    detail="La résolution de l'image dépasse la limite autorisée.",
                )
            rgb_image = ImageOps.exif_transpose(image).convert("RGB")
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as error:
        raise HTTPException(
            status_code=400,
            detail="Fichier image invalide ou non pris en charge.",
        ) from error

    image_tensor = preprocess(rgb_image).unsqueeze(0)
    with torch.inference_mode():
        probabilities = torch.softmax(model(image_tensor)[0], dim=0)
        top_probabilities, top_indices = torch.topk(
            probabilities,
            k=3,
        )

    top3 = [
        {
            "classe": CLASSES[int(index)],
            "probabilite": float(probability),
        }
        for probability, index in zip(top_probabilities, top_indices)
    ]
    return {
        "classe": top3[0]["classe"],
        "confiance": top3[0]["probabilite"],
        "top3": top3,
    }
