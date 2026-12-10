# Deep Learning Projects

A French-language academic portfolio presenting Khalid Salhi's projects in
Deep Learning and computer vision.

## Projects

- **Waste sorting** — image classification into nine waste categories.
- **PlantVillage** — a ViT-B/16 transfer-learning study across 38 plant disease
  classes. The page reports the benchmark results; live inference is not enabled
  until the trained checkpoint and API are available.
- **Live image analysis** — samples images from a webcam or video and sends them
  to the waste-classification API.

## Run locally

Requires Node.js and pnpm.

```powershell
pnpm install
pnpm dev
```

Create a production build with `pnpm build`.

## Waste-classification API

The website sends image uploads to `POST /predict`. Set `VITE_API_URL` to the
base URL of the deployed FastAPI service before building the frontend. The API
must allow the website origin through CORS. For local development, the frontend
defaults to `http://127.0.0.1:8000`.

The API service, model weights, training notebooks, datasets, and academic
reports are intentionally not included in this source-only repository.
