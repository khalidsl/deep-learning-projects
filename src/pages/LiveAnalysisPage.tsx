import { useEffect, useRef, useState } from "react"

import { Link } from "react-router-dom"

import SiteHeader from "../components/SiteHeader"

import { predictWaste, type WastePrediction } from "../lib/wasteApi"

type Source = "camera" | "video"

const CLASS_LABELS: Record<string, string> = {
  battery: "Batterie",

  cardboard: "Carton",

  glass: "Verre",

  metal: "Métal",

  organic: "Déchet organique",

  paper: "Papier",

  plastic: "Plastique",

  textile: "Textile",

  trash: "Déchet divers",
}

function captureFrame(
  video: HTMLVideoElement,

  canvas: HTMLCanvasElement,
): Promise<Blob> {
  if (!video.videoWidth || !video.videoHeight) {
    return Promise.reject(new Error("La vidéo n'est pas encore prête."))
  }

  const scale = Math.min(1, 640 / Math.max(video.videoWidth, video.videoHeight))

  canvas.width = Math.round(video.videoWidth * scale)

  canvas.height = Math.round(video.videoHeight * scale)

  const context = canvas.getContext("2d")

  if (!context) {
    return Promise.reject(new Error("Impossible de lire l'image vidéo."))
  }

  context.drawImage(video, 0, 0, canvas.width, canvas.height)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error("Impossible de préparer l'image à analyser."))
      },

      "image/jpeg",

      0.82,
    )
  })
}

function delay(milliseconds: number) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds))
}

export default function LiveAnalysisPage() {
  const [source, setSource] = useState<Source>("camera")

  const [videoFile, setVideoFile] = useState<File | null>(null)

  const [videoUrl, setVideoUrl] = useState<string | null>(null)

  const [prediction, setPrediction] = useState<WastePrediction | null>(null)

  const [error, setError] = useState<string | null>(null)

  const [isRunning, setIsRunning] = useState(false)

  const [frameCount, setFrameCount] = useState(0)

  const videoRef = useRef<HTMLVideoElement>(null)

  const canvasRef = useRef<HTMLCanvasElement>(null)

  const streamRef = useRef<MediaStream | null>(null)

  const runIdRef = useRef(0)

  useEffect(() => {
    if (!videoFile) {
      setVideoUrl(null)

      return
    }

    const url = URL.createObjectURL(videoFile)

    setVideoUrl(url)

    return () => URL.revokeObjectURL(url)
  }, [videoFile])

  useEffect(
    () => () => {
      runIdRef.current += 1

      streamRef.current?.getTracks().forEach((track) => track.stop())
    },

    [],
  )

  function stopAnalysis() {
    runIdRef.current += 1

    setIsRunning(false)

    streamRef.current?.getTracks().forEach((track) => track.stop())

    streamRef.current = null

    const video = videoRef.current

    if (video) {
      video.pause()

      video.srcObject = null
    }
  }

  async function processFrames(video: HTMLVideoElement, runId: number) {
    while (runIdRef.current === runId) {
      if (source === "video" && video.ended) break

      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        try {
          const canvas = canvasRef.current

          if (!canvas) throw new Error("Le composant d’analyse n’est pas prêt.")

          const frame = await captureFrame(video, canvas)

          const result = await predictWaste(frame, "capture.jpg")

          if (runIdRef.current !== runId) return

          setPrediction(result)

          setFrameCount((count) => count + 1)

          setError(null)
        } catch (caught) {
          if (runIdRef.current !== runId) return

          setError(
            caught instanceof TypeError
              ? "Impossible de joindre l’API déchets. Vérifiez VITE_API_URL et le démarrage du serveur."
              : caught instanceof Error
                ? caught.message
                : "Une erreur inattendue est survenue.",
          )

          runIdRef.current += 1

          setIsRunning(false)

          streamRef.current?.getTracks().forEach((track) => track.stop())

          streamRef.current = null

          return
        }
      }

      if (source === "video" && video.ended) break

      await delay(1800)
    }

    if (runIdRef.current === runId) {
      runIdRef.current += 1

      setIsRunning(false)

      video.pause()

      streamRef.current?.getTracks().forEach((track) => track.stop())

      streamRef.current = null
    }
  }

  async function startAnalysis() {
    const video = videoRef.current

    if (!video) {
      setError("Le lecteur vidéo n'est pas prêt.")

      return
    }

    setError(null)

    setPrediction(null)

    const runId = runIdRef.current + 1

    runIdRef.current = runId

    try {
      if (source === "camera") {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "La caméra nécessite un navigateur compatible et une page HTTPS (ou localhost).",
          )
        }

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
      } else {
        if (!videoFile || !videoUrl) {
          throw new Error("Choisissez d’abord un fichier vidéo.")
        }

        video.src = videoUrl

        video.currentTime = 0
      }

      await video.play()

      if (runIdRef.current !== runId) return

      setIsRunning(true)

      void processFrames(video, runId)
    } catch (caught) {
      if (runIdRef.current !== runId) return

      runIdRef.current += 1

      setIsRunning(false)

      setError(
        caught instanceof DOMException && caught.name === "NotAllowedError"
          ? "L’accès à la caméra ou à la lecture vidéo a été refusé."
          : caught instanceof Error
            ? caught.message
            : "Impossible de démarrer l’analyse.",
      )

      streamRef.current?.getTracks().forEach((track) => track.stop())

      streamRef.current = null
    }
  }

  function chooseSource(nextSource: Source) {
    stopAnalysis()

    setSource(nextSource)

    setError(null)

    setPrediction(null)
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="bg-night py-16 text-paper sm:py-20">
          <div className="wrap">
            <Link
              to="/"
              className="eyebrow text-mist transition hover:text-sun"
            >
              ← Accueil
            </Link>
            <p className="eyebrow mt-10 text-sun">
              Démonstrateur · Tri des déchets
            </p>
            <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.7rem)]">
              Analyser un flux d’images.
            </h1>
            <p className="mt-5 max-w-3xl text-lg text-paper/75">
              Une image est envoyée au modèle de tri existant toutes les 1,8
              secondes environ ; le temps de réponse peut allonger cet
              intervalle. Le résultat s’affiche ici.
            </p>
          </div>
        </section>

        <section className="section-y">
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={source === "camera"}
                  onClick={() => chooseSource("camera")}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    source === "camera"
                      ? "bg-forest text-white"
                      : "border border-forest/15 bg-white text-forest"
                  }`}
                >
                  Caméra
                </button>
                <button
                  type="button"
                  aria-pressed={source === "video"}
                  onClick={() => chooseSource("video")}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    source === "video"
                      ? "bg-forest text-white"
                      : "border border-forest/15 bg-white text-forest"
                  }`}
                >
                  Fichier vidéo
                </button>
              </div>

              {source === "video" && (
                <div>
                  <label
                    htmlFor="video-file"
                    className="mb-2 block text-sm font-semibold text-forest"
                  >
                    Choisir une vidéo
                  </label>
                  <input
                    id="video-file"
                    type="file"
                    accept="video/*"
                    onChange={(event) => {
                      stopAnalysis()

                      setPrediction(null)

                      setError(null)

                      setVideoFile(event.target.files?.[0] ?? null)
                    }}
                    className="block w-full rounded-xl border border-forest/15 bg-white p-3 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-white"
                  />
                </div>
              )}

              <div className="relative overflow-hidden rounded-3xl bg-night">
                <video
                  ref={videoRef}
                  src={source === "video" ? (videoUrl ?? undefined) : undefined}
                  autoPlay={source === "camera"}
                  muted
                  playsInline
                  controls={source === "video"}
                  className="aspect-video w-full object-contain"
                  aria-label={
                    source === "camera"
                      ? "Aperçu de la caméra"
                      : "Aperçu de la vidéo sélectionnée"
                  }
                />
                {source === "camera" && !isRunning && (
                  <p className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center text-sm text-paper/75">
                    Démarrez l’analyse pour autoriser l’accès à la caméra.
                  </p>
                )}
              </div>
              <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

              <div className="flex flex-wrap items-center gap-3">
                {!isRunning ? (
                  <button
                    type="button"
                    onClick={startAnalysis}
                    disabled={source === "video" && !videoFile}
                    className="rounded-full bg-forest px-6 py-3 font-semibold text-white transition hover:bg-deep disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Démarrer l’analyse
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopAnalysis}
                    className="rounded-full border border-forest/20 bg-white px-6 py-3 font-semibold text-forest transition hover:bg-[#eaecf7]"
                  >
                    Arrêter
                  </button>
                )}
                <span className="text-sm text-ink-soft" aria-live="polite">
                  {isRunning
                    ? `Analyse active · ${frameCount} image(s) traitée(s)`
                    : `${frameCount} image(s) traitée(s)`}
                </span>
              </div>
              {error && (
                <p
                  role="alert"
                  className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-800"
                >
                  {error}
                </p>
              )}
            </div>

            <aside className="self-start rounded-3xl border border-forest/10 bg-white p-6 sm:p-8 lg:col-span-5">
              <p className="eyebrow text-deep">Prédiction du modèle</p>
              {prediction ? (
                <div aria-live="polite">
                  <p className="display mt-5 text-4xl text-forest">
                    {CLASS_LABELS[prediction.classe] ?? prediction.classe}
                  </p>
                  <p className="mt-2 text-sm text-ink-soft">
                    Confiance estimée :{" "}
                    <strong className="text-forest">
                      {Math.round(prediction.confiance * 100)} %
                    </strong>
                  </p>
                  <ul className="mt-6 space-y-3">
                    {prediction.top3.map((item) => (
                      <li
                        key={item.classe}
                        className="flex items-center justify-between gap-4 border-t border-forest/10 pt-3 text-sm"
                      >
                        <span>{CLASS_LABELS[item.classe] ?? item.classe}</span>
                        <span className="font-mono text-forest">
                          {Math.round(item.probabilite * 100)} %
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                  Le résultat de la prochaine image analysée apparaîtra ici.
                  Vérifiez que l’API de classification des déchets est démarrée
                  et que <code>VITE_API_URL</code> pointe vers cette API.
                </p>
              )}
              <div className="mt-7 border-t border-forest/10 pt-5 text-xs leading-relaxed text-ink-soft">
                Chaque image capturée est envoyée à l’API pour classification.
                La vidéo complète n’est pas enregistrée par cette interface.
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  )
}
