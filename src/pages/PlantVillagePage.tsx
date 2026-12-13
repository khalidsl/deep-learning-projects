import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

import SiteHeader from "../components/SiteHeader"
import { captureVideoFrame, delay } from "../lib/videoCapture"
import { predictPlant, type PlantPrediction } from "../lib/plantVillageApi"

const metrics = [
  { value: "97,72 %", label: "Accuracy sur le test PlantVillage" },

  { value: "96,77 %", label: "F1 macro sur le test PlantVillage" },

  { value: "38", label: "Classes de maladies et de plantes" },
]

const API_CONFIGURED = Boolean(
  import.meta.env.VITE_PLANTVILLAGE_API_URL?.trim(),
)

type InputMode = "upload" | "camera"

const CROP_LABELS: Record<string, string> = {
  Apple: "Pommier",
  Blueberry: "Myrtillier",
  "Cherry_(including_sour)": "Cerisier",
  "Corn_(maize)": "Maïs",
  Grape: "Vigne",
  Orange: "Oranger",
  Peach: "Pêcher",
  "Pepper,_bell": "Poivron",
  Potato: "Pomme de terre",
  Raspberry: "Framboisier",
  Soybean: "Soja",
  Squash: "Courge",
  Strawberry: "Fraisier",
  Tomato: "Tomate",
}

const DISEASE_LABELS: Record<string, string> = {
  Apple_scab: "tavelure",
  Black_rot: "pourriture noire",
  Cedar_apple_rust: "rouille du cèdre",
  healthy: "saine",
  Powdery_mildew: "oïdium",
  "Cercospora_leaf_spot Gray_leaf_spot": "cercosporiose / taches grises",
  Common_rust_: "rouille commune",
  Northern_Leaf_Blight: "helminthosporiose du Nord",
  "Esca_(Black_Measles)": "esca (rougeot)",
  "Leaf_blight_(Isariopsis_Leaf_Spot)": "brûlure foliaire",
  "Haunglongbing_(Citrus_greening)": "huanglongbing",
  Bacterial_spot: "taches bactériennes",
  Early_blight: "alternariose précoce",
  Late_blight: "mildiou",
  Leaf_Mold: "moisissure foliaire",
  Septoria_leaf_spot: "septoriose",
  "Spider_mites Two-spotted_spider_mite": "acariens à deux points",
  Target_Spot: "maladie des taches cibles",
  Tomato_Yellow_Leaf_Curl_Virus: "virus de l’enroulement jaune",
  Tomato_mosaic_virus: "virus de la mosaïque",
  Leaf_scorch: "brûlure foliaire",
}

function formatPlantClass(className: string) {
  const [crop, disease] = className.split("___")
  const cropLabel = CROP_LABELS[crop] ?? crop.replace(/_/g, " ")
  const diseaseLabel = DISEASE_LABELS[disease] ?? disease.replace(/_/g, " ")
  return `${cropLabel} · ${diseaseLabel}`
}

export default function PlantVillagePage() {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [prediction, setPrediction] = useState<PlantPrediction | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [inputMode, setInputMode] = useState<InputMode>("upload")
  const [isStreaming, setIsStreaming] = useState(false)
  const [frameCount, setFrameCount] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const runIdRef = useRef(0)

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  useEffect(
    () => () => {
      runIdRef.current += 1
      streamRef.current?.getTracks().forEach((track) => track.stop())
    },
    [],
  )

  function stopCameraAnalysis() {
    runIdRef.current += 1
    setIsStreaming(false)
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    const video = videoRef.current
    if (video) {
      video.pause()
      video.srcObject = null
    }
  }

  async function processCameraFrames(video: HTMLVideoElement, runId: number) {
    while (runIdRef.current === runId) {
      if (
        streamRef.current
          ?.getVideoTracks()
          .some((track) => track.readyState === "ended")
      ) {
        setError("La caméra s’est arrêtée.")
        stopCameraAnalysis()
        return
      }

      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        try {
          const canvas = canvasRef.current
          if (!canvas) throw new Error("Le composant d’analyse n’est pas prêt.")

          const frame = await captureVideoFrame(video, canvas)
          const result = await predictPlant(frame, "capture-camera.jpg")

          if (runIdRef.current !== runId) return

          setPrediction(result)
          setFrameCount((count) => count + 1)
          setError(null)
        } catch (caught) {
          if (runIdRef.current !== runId) return

          setError(
            caught instanceof TypeError
              ? "Impossible de joindre l’API PlantVillage. Vérifiez son URL et son démarrage."
              : caught instanceof Error
                ? caught.message
                : "Une erreur inattendue est survenue.",
          )
          stopCameraAnalysis()
          return
        }
      }

      await delay(2000)
    }
  }

  async function startCameraAnalysis() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError(
        "La caméra nécessite un navigateur compatible et une page HTTPS (ou localhost).",
      )
      return
    }

    const video = videoRef.current
    if (!video) {
      setError("L’aperçu de la caméra n’est pas prêt.")
      return
    }

    const runId = runIdRef.current + 1
    runIdRef.current = runId
    setIsStreaming(true)
    setFrameCount(0)
    setPrediction(null)
    setError(null)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      })

      if (runIdRef.current !== runId) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      streamRef.current = stream
      video.srcObject = stream
      await video.play()

      if (runIdRef.current === runId) {
        void processCameraFrames(video, runId)
      }
    } catch (caught) {
      if (runIdRef.current !== runId) return

      setIsStreaming(false)
      setError(
        caught instanceof DOMException && caught.name === "NotAllowedError"
          ? "L’accès à la caméra a été refusé."
          : caught instanceof Error
            ? caught.message
            : "Impossible de démarrer la caméra.",
      )
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }

  function chooseInputMode(nextMode: InputMode) {
    stopCameraAnalysis()
    setInputMode(nextMode)
    setPrediction(null)
    setError(null)
    setFrameCount(0)
  }

  async function analyzeImage() {
    if (!file || inputMode !== "upload") return

    setIsLoading(true)
    setError(null)
    setPrediction(null)
    try {
      setPrediction(await predictPlant(file, file.name))
    } catch (caught) {
      setError(
        caught instanceof TypeError
          ? "Impossible de joindre l’API PlantVillage. Vérifiez son URL et son démarrage."
          : caught instanceof Error
            ? caught.message
            : "Une erreur inattendue est survenue.",
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="bg-forest py-20 text-paper sm:py-28">
          <div className="wrap">
            <Link
              to="/#projects"
              className="eyebrow text-paper/65 transition hover:text-sun"
            >
              ← Tous les projets
            </Link>
            <p className="eyebrow mt-12 text-sun">
              Projet 02 · Classification d’images
            </p>
            <h1 className="display mt-5 max-w-5xl text-[clamp(3rem,7vw,6.6rem)]">
              Reconnaître les maladies des plantes.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-paper/75 sm:text-xl">
              Un travail de transfer learning avec ViT-B/16 sur PlantVillage,
              pour classer les feuilles parmi 38 catégories et comparer les
              résultats sur le jeu de test.
            </p>
          </div>
        </section>

        <section className="section-y">
          <div className="wrap">
            <div className="grid gap-4 sm:grid-cols-3">
              {metrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-3xl border border-forest/10 bg-white p-7"
                >
                  <p className="display text-4xl text-forest sm:text-5xl">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-sm text-ink-soft">{metric.label}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-5 text-deep">Méthode</p>
                <h2 className="display text-4xl text-forest sm:text-5xl">
                  Un modèle pré-entraîné, adapté à 38 classes.
                </h2>
                <p className="mt-5 max-w-3xl leading-relaxed text-ink-soft">
                  Le notebook compare plusieurs architectures et retient
                  ViT-B/16 avec des poids ImageNet. Les résultats rapportés
                  proviennent d’un jeu de test séparé ; ils ne garantissent pas
                  les mêmes performances sur des photos prises en conditions
                  agricoles réelles.
                </p>
              </div>
              <aside className="rounded-3xl bg-[#eaecf7] p-7 lg:col-span-5">
                <p className="eyebrow text-deep">Démonstrateur ViT-B/16</p>
                <h3 className="display mt-4 text-3xl text-forest">
                  Tester une feuille.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Le modèle ViT-B/16 reconnaît 38 catégories de plantes et de
                  maladies. Importez une photo ou démarrez la caméra pour
                  obtenir les trois prédictions les plus probables. Outil d’aide
                  : vérifiez le résultat sur le terrain.
                </p>
                <div
                  className="mt-6 flex flex-wrap gap-2"
                  aria-label="Mode d’analyse"
                >
                  <button
                    type="button"
                    aria-pressed={inputMode === "upload"}
                    onClick={() => chooseInputMode("upload")}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      inputMode === "upload"
                        ? "bg-forest text-white"
                        : "border border-forest/15 bg-white text-forest"
                    }`}
                  >
                    Importer une photo
                  </button>
                  <button
                    type="button"
                    aria-pressed={inputMode === "camera"}
                    onClick={() => chooseInputMode("camera")}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      inputMode === "camera"
                        ? "bg-forest text-white"
                        : "border border-forest/15 bg-white text-forest"
                    }`}
                  >
                    Caméra en direct
                  </button>
                </div>
                {inputMode === "upload" ? (
                  <>
                    <label
                      htmlFor="plant-image"
                      className="mb-2 mt-5 block text-sm font-semibold text-forest"
                    >
                      Photo de la feuille · JPG, PNG ou WebP · 10 Mo maximum
                    </label>
                    <input
                      id="plant-image"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) => {
                        const selected = event.target.files?.[0] ?? null
                        setPrediction(null)
                        if (selected && selected.size > 10 * 1024 * 1024) {
                          setFile(null)
                          setError("Le fichier dépasse la limite de 10 Mo.")
                          event.target.value = ""
                          return
                        }
                        setFile(selected)
                        setError(null)
                      }}
                      className="block w-full rounded-xl border border-forest/10 bg-white p-3 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-white"
                    />
                    <button
                      type="button"
                      onClick={analyzeImage}
                      disabled={!file || isLoading || !API_CONFIGURED}
                      className="mt-4 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isLoading ? "Analyse en cours…" : "Analyser la feuille"}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="relative mt-5 overflow-hidden rounded-2xl bg-forest/10">
                      <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="aspect-video w-full object-contain"
                        aria-label="Aperçu de la caméra pour analyser une feuille"
                      />
                      {!isStreaming && (
                        <p className="pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-sm text-ink-soft">
                          Démarrez l’analyse pour autoriser l’accès à la caméra.
                        </p>
                      )}
                    </div>
                    <canvas
                      ref={canvasRef}
                      className="hidden"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={
                        isStreaming ? stopCameraAnalysis : startCameraAnalysis
                      }
                      disabled={!API_CONFIGURED && !isStreaming}
                      className="mt-4 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isStreaming
                        ? "Arrêter l’analyse"
                        : "Démarrer l’analyse en direct"}
                    </button>
                    <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                      Un instantané est analysé environ toutes les 2 secondes,
                      selon le temps de réponse. Seuls ces instantanés sont
                      envoyés à l’API ; la vidéo complète n’est ni envoyée ni
                      enregistrée.
                    </p>
                    <p
                      className="mt-2 text-xs text-ink-soft"
                      aria-live="polite"
                    >
                      {frameCount} image(s) analysée(s)
                    </p>
                  </>
                )}
                {!API_CONFIGURED && (
                  <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                    L’API n’est pas encore configurée dans Vercel. Ajoutez
                    <code className="mx-1">VITE_PLANTVILLAGE_API_URL</code>
                    après avoir déployé le service.
                  </p>
                )}
                {error && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-800"
                  >
                    {error}
                  </p>
                )}
                {inputMode === "upload" && previewUrl && (
                  <div className="mt-5 rounded-2xl bg-white p-3">
                    <img
                      src={previewUrl}
                      alt="Feuille sélectionnée pour l’analyse"
                      className="mx-auto max-h-56 rounded-xl object-contain"
                    />
                  </div>
                )}
                {prediction && (
                  <div
                    aria-live="polite"
                    className="mt-5 rounded-2xl bg-white p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-deep">
                      Prédiction principale
                    </p>
                    <p className="display mt-2 text-2xl text-forest">
                      {formatPlantClass(prediction.classe)}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft">
                      Confiance estimée :{" "}
                      <strong className="text-forest">
                        {Math.round(prediction.confiance * 100)} %
                      </strong>
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-forest/10 pt-3">
                      {prediction.top3.slice(1).map((item) => (
                        <li
                          key={item.classe}
                          className="flex justify-between gap-3 text-sm text-ink-soft"
                        >
                          <span>{formatPlantClass(item.classe)}</span>
                          <span className="shrink-0 font-mono text-forest">
                            {Math.round(item.probabilite * 100)} %
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>

            <div className="mt-14 rounded-3xl border border-forest/10 bg-white p-7 sm:p-10">
              <p className="eyebrow text-deep">Parcours d’une prédiction</p>
              <div className="mt-7 grid gap-4 md:grid-cols-4">
                {[
                  ["01", "Photo de feuille", "Image RGB en entrée"],

                  ["02", "Prétraitement", "224 × 224 · normalisation ImageNet"],

                  [
                    "03",
                    "ViT-B/16",
                    "Extraction et comparaison des caractéristiques",
                  ],

                  [
                    "04",
                    "Classe prédite",
                    "Une catégorie parmi les 38 classes",
                  ],
                ].map(([number, title, description]) => (
                  <div key={number} className="rounded-2xl bg-paper p-5">
                    <span className="font-mono text-xs text-fresh">
                      {number}
                    </span>
                    <h3 className="mt-3 font-semibold text-forest">{title}</h3>
                    <p className="mt-2 text-sm text-ink-soft">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-forest/10 py-8">
        <div className="wrap flex flex-wrap justify-between gap-4 text-sm text-ink-soft">
          <span>Khalid Salhi · Projet académique</span>
          <Link to="/" className="font-semibold text-forest hover:text-fresh">
            Retour à l’accueil
          </Link>
        </div>
      </footer>
    </div>
  )
}
