# API PlantVillage ViT-B/16

API FastAPI distincte de l'API TensorFlow du projet déchets. Elle charge le
checkpoint PyTorch `plantvillage_vit_b16.pth`, classe les images dans les 38
classes PlantVillage et expose `GET /`, `GET /health` ainsi que `POST /predict`.

## Développement local

Depuis la racine du dépôt, avec Python 3.12 ou 3.13 :

```powershell
py -3.13 -m venv .venv-plantvillage
.\.venv-plantvillage\Scripts\Activate.ps1
python -m pip install -r plantvillage_api\requirements.txt
python -m uvicorn app:app --app-dir plantvillage_api --reload --host 127.0.0.1 --port 8001
```

Le checkpoint doit être placé à la racine du dépôt, ou son chemin peut être
fourni par `PLANTVILLAGE_MODEL_PATH`. Le fichier modèle est ignoré par Git.
Tester l'état de l'API sur `http://127.0.0.1:8001/health`. La prédiction
s'effectue par `POST /predict` avec un champ multipart `file`.

## Déploiement sur Railway

Créer un service Railway depuis ce dépôt avec **Root Directory**
`/plantvillage_api`. Le `Procfile` démarre l'API. Ne pas ajouter le checkpoint
au dépôt GitHub : héberger le fichier dans un dépôt de modèle Hugging Face, puis
configurer ces variables Railway :

- `PLANTVILLAGE_MODEL_URL` : URL HTTPS directe vers le fichier `.pth`
  (par exemple l'URL `resolve/main/plantvillage_vit_b16.pth` de Hugging Face).
- `PLANTVILLAGE_MODEL_PATH` : chemin temporaire où Railway téléchargera le
  checkpoint, par exemple `/tmp/plantvillage_vit_b16.pth`.
- `HF_TOKEN` : uniquement si le dépôt du modèle est privé.
- `CORS_ORIGINS` : origine(s) du site Vercel, séparées par des virgules.

Au démarrage, l'API télécharge le modèle vers le stockage temporaire si le
fichier local n'existe pas. Un redémarrage peut donc télécharger à nouveau les
328 Mo. Si ce comportement devient gênant, déplacer le modèle vers un stockage
persistant compatible avec Railway.

## Connexion du site Vercel

Définir `VITE_PLANTVILLAGE_API_URL` sur l'URL publique du service Railway, sans
ajouter `/predict`, puis redéployer le frontend. Cette variable est différente
de `VITE_API_URL`, qui reste réservée au modèle déchets.

L'API construit le même ViT-B/16 que le notebook, charge le `state_dict` de
façon stricte et utilise l'ordre alphabétique des dossiers PlantVillage pour
faire correspondre les 38 sorties. Le prétraitement reprend le redimensionnement
224 × 224 et la normalisation ImageNet du notebook.
