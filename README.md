# Deep Learning Projects

A French-language academic portfolio showcasing computer-vision projects by
Khalid Salhi.

**[Live web demo](https://deep-learning-projects-one.vercel.app/)** · [Profile](https://github.com/khalidsl) · [Waste API source](https://github.com/khalidsl/waste-model-api)

## Architecture

```mermaid
flowchart LR
    A[Image upload or camera frame] --> B[React / Vite frontend]
    B --> C[FastAPI waste service]
    B --> D[FastAPI PlantVillage service]
    C --> E[Keras CNN, 9 classes]
    D --> F[PyTorch ViT-B/16, 38 classes]
    E --> G[Classification result]
    F --> G
```

## Projects

- **Waste sorting** — a CNN classifies images into nine waste categories.
- **Live waste analysis** — the browser samples a webcam or video and sends an
  image to the waste-classification API about every 1.8 seconds.
- **PlantVillage** — a ViT-B/16 transfer-learning model classifies images into
  38 plant and disease categories. The page supports photo uploads and live
  camera analysis, which sends a still image about every two seconds.

PlantVillage test-set evaluation: **97.72% accuracy** and **96.77% macro F1**.
These results do not guarantee the same performance on
photos taken in real agricultural conditions. Treat predictions as guidance,
not as a confirmed diagnosis.

## Run the website locally

Requires Node.js and pnpm.

```powershell
pnpm install
pnpm dev
```

Create a production build with:

```powershell
pnpm build
```

## Configure the prediction APIs

The website uses two separate FastAPI services. Configure the API base URLs in
a local `.env.local` file:

```dotenv
VITE_API_URL=http://127.0.0.1:8000
VITE_PLANTVILLAGE_API_URL=http://127.0.0.1:8001
```

Set only the variables for the services you use. For production, replace the
local URLs with the corresponding deployed API base URLs; do not append
`/predict`. Configure each API to allow requests from the website's origin
through CORS.

Both variables start with `VITE_`, so their values are included in the
browser-facing frontend build. Set them as public configuration values, not as
secrets, and never put credentials or tokens in them. After changing a value,
restart the local Vite server or rebuild and redeploy the website.

The waste website defaults to `http://127.0.0.1:8000` if `VITE_API_URL` is
unset. PlantVillage requires `VITE_PLANTVILLAGE_API_URL` to be set before its
prediction features can be used.

## Camera and image handling

Camera access requires the user's permission and a secure browser context
(HTTPS, or `localhost` during development). Live analysis sends individual
captured still images to the selected API for classification; the website does
not upload the complete camera or video stream. The API receives those still
images to process each prediction.

## API services and model files

- The waste-classification API and its model are maintained in the separate
  [`waste-model-api`](https://github.com/khalidsl/waste-model-api) repository.
  Its metadata records 72.08% test accuracy for the nine-class CNN (academic test set).
- The PlantVillage API source and deployment instructions are in
  [`plantvillage_api/README.md`](./plantvillage_api/README.md). Its PyTorch
  checkpoint is a large file and is intentionally excluded from Git.
