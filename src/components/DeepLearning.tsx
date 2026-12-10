import { useEffect, useRef, useState } from "react"
import { Bottle } from "./WasteObjects"
import { gsap, revealByAttributes, useMotion } from "../lib/motion"
import { predictWaste, type WastePrediction } from "../lib/wasteApi"

type Prediction = WastePrediction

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

const px = [
  3, 5, 2, 7, 4, 6, 1, 8, 5, 3, 7, 2, 6, 4, 8, 1, 2, 6, 3, 5, 7, 4, 2, 8, 5, 1,
  6, 3, 4, 7, 5, 2,
]

function Pixels({
  cols = 8,
  rows = 4,
  size = 9,
  kernel = false,
}: {
  cols?: number
  rows?: number
  size?: number
  kernel?: boolean
}) {
  return (
    <svg
      viewBox={`0 0 ${cols * size} ${rows * size}`}
      className="w-full"
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect
          key={i}
          x={(i % cols) * size}
          y={Math.floor(i / cols) * size}
          width={size - 1}
          height={size - 1}
          fill="#40916C"
          fillOpacity={0.15 + px[i % px.length] / 10}
        />
      ))}
      {kernel && (
        <rect
          x="0"
          y="0"
          width={size * 3}
          height={size * 3}
          fill="none"
          stroke="#F9C74F"
          strokeWidth="1.8"
          className="scan-beam"
          style={{ ["--scan" as string]: `${(cols - 3) * size}px` }}
        />
      )}
    </svg>
  )
}

const maps = (
  <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
    {[0, 1, 2].map((m) => (
      <div key={m} className="rounded-sm bg-night/50 p-1">
        <Pixels cols={4} rows={4} size={6} />
        <div
          className="mt-0.5 h-0.5 rounded-full"
          style={{ background: ["#4CC9F0", "#F9C74F", "#40916C"][m] }}
        />
      </div>
    ))}
  </div>
)

const dense = (
  <svg viewBox="0 0 100 60" className="w-full" aria-hidden="true">
    {[10, 50, 90].map((x, c) =>
      [0, 1, 2, 3].slice(0, c === 1 ? 4 : 3).map((r) => {
        const y = c === 1 ? 8 + r * 15 : 15 + r * 15
        return (
          <circle
            key={`${c}${r}`}
            cx={x}
            cy={y}
            r="4"
            fill={c === 2 ? "#F9C74F" : "#4CC9F0"}
          />
        )
      }),
    )}
    {[0, 1, 2].flatMap((a) =>
      [0, 1, 2, 3].map((b) => (
        <line
          key={`${a}-${b}`}
          x1="10"
          y1={15 + a * 15}
          x2="50"
          y2={8 + b * 15}
          stroke="#4CC9F0"
          strokeOpacity=".3"
        />
      )),
    )}
    {[0, 1, 2, 3].flatMap((a) =>
      [0, 1, 2].map((b) => (
        <line
          key={`b${a}-${b}`}
          x1="50"
          y1={8 + a * 15}
          x2="90"
          y2={15 + b * 15}
          stroke="#4CC9F0"
          strokeOpacity=".3"
        />
      )),
    )}
  </svg>
)

const steps = [
  {
    t: "Image d’entrée",
    d: "Une grille de pixels, par exemple la photo d’un objet sur le convoyeur.",
    v: <Pixels cols={8} rows={4} />,
  },
  {
    t: "Convolution",
    d: "Un petit filtre glisse sur l’image pour détecter des motifs locaux.",
    v: <Pixels cols={8} rows={4} kernel />,
  },
  {
    t: "Extraction de caractéristiques",
    d: "Des cartes de caractéristiques mettent en évidence bords, textures, formes.",
    v: maps,
  },
  {
    t: "Pooling / sous-échantillonnage",
    d: "On réduit la taille des cartes en gardant l’information essentielle.",
    v: <Pixels cols={4} rows={2} size={14} />,
  },
  {
    t: "Classification",
    d: "Des couches denses combinent les caractéristiques pour produire un score par classe.",
    v: dense,
  },
  {
    t: "Classe prédite",
    d: "La classe la plus probable est retenue, ici à titre d’exemple.",
    v: (
      <ul className="flex flex-wrap gap-1.5 text-[0.7rem]" aria-hidden="true">
        {["Plastique", "Carton", "Métal", "Verre"].map((c, i) => (
          <li
            key={c}
            className={`rounded-full px-2.5 py-1 ${
              i === 0
                ? "bg-sun font-semibold text-night"
                : "ring-1 ring-white/25 text-mist"
            }`}
          >
            {c}
          </li>
        ))}
      </ul>
    ),
  },
]

const notions = [
  {
    k: "CNN",
    t: "Réseau de neurones convolutif",
    d: "Famille de réseaux conçue pour les images : elle exploite la structure spatiale des pixels grâce à des filtres appris pendant l'entraînement.",
  },
  {
    k: "Extraction",
    t: "Des caractéristiques apprises",
    d: "Les premières couches captent des motifs simples (contours, textures), les suivantes des motifs plus abstraits. Elles sont apprises, non écrites à la main.",
  },
  {
    k: "Classification",
    t: "Une étiquette par image",
    d: "Le modèle répond à « que voit-on ? » et attribue une classe à l'image entière : plastique, carton, métal ou verre.",
  },
  {
    k: "Détection · YOLO",
    t: "Où et quoi, en une passe",
    d: "Les approches de détection comme YOLO localisent chaque objet par une boîte englobante et lui associent une classe, utile quand plusieurs déchets sont dans l'image.",
  },
]

export default function DeepLearning() {
  const root = useRef<HTMLElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  useMotion(root, ({ motion }, el) => {
    if (!motion) return
    revealByAttributes(el)
    const items = gsap.utils.toArray<HTMLElement>("[data-step]", el)
    const conns = gsap.utils.toArray<HTMLElement>("[data-conn]", el)
    gsap.set(items, { opacity: 0.25, y: 20 })
    gsap.set(conns, { "--p": 0 })
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "[data-pipeline]",
        start: "top 70%",
        end: "bottom 55%",
        scrub: 0.6,
      },
    })
    items.forEach((it, i) => {
      tl.to(it, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
      if (conns[i]) tl.to(conns[i], { "--p": 1, duration: 0.8 }, "<0.4")
    })
  })

  async function classifyImage() {
    if (!file) return
    setIsLoading(true)
    setError(null)
    setPrediction(null)

    try {
      setPrediction(await predictWaste(file, file.name))
    } catch (caught) {
      setError(
        caught instanceof TypeError
          ? "Impossible de joindre le serveur du modèle. Vérifiez que l’API FastAPI est démarrée."
          : caught instanceof Error
            ? caught.message
            : "Une erreur inattendue est survenue.",
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section
      ref={root}
      id="deep-learning"
      aria-labelledby="dl-title"
      className="section-y relative overflow-hidden bg-forest text-paper"
    >
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6 text-sun">
              04 — Deep Learning &amp; vision par ordinateur
            </p>
            <h2 id="dl-title" data-headline className="display h-xl">
              De l'image à la décision.
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-md self-end text-lg text-paper/80 lg:col-span-5"
          >
            Quand l'apparence des objets, l'éclairage et l'arrière-plan varient,
            écrire des règles à la main devient fragile. Les approches de Deep
            Learning apprennent les caractéristiques utiles directement à partir
            d'exemples.
          </p>
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="eyebrow mb-6 text-cyan">
            Schéma pédagogique d'un pipeline CNN
          </h3>
          <ol data-pipeline className="grid gap-0 lg:grid-cols-6 lg:gap-0">
            {steps.map((s, i) => (
              <li key={s.t} className="relative flex flex-col lg:block">
                <div
                  data-step
                  className="relative z-10 h-full rounded-2xl bg-night/70 p-5 ring-1 ring-white/10 lg:mr-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-sun">0{i + 1}</span>
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-cyan shadow-[0_0_10px_#4CC9F0]"
                    />
                  </div>
                  <div className="my-5 min-h-16 rounded-lg bg-forest/50 p-3">
                    {s.v}
                  </div>
                  <p className="display h-md !text-xl">{s.t}</p>
                  <p className="mt-2 text-sm text-mist">{s.d}</p>
                </div>
                {i < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="ml-8 h-8 w-0.5 bg-white/15 lg:absolute lg:-right-3 lg:top-1/2 lg:z-0 lg:ml-0 lg:h-0.5 lg:w-6"
                  >
                    <div
                      data-conn
                      className="h-full w-full origin-top bg-sun [--p:1] [transform:scale(1,var(--p))] lg:origin-left lg:[transform:scale(var(--p),1)]"
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm text-mist">
            Il s'agit d'un schéma éducatif, et non du rendu littéral de l'état
            interne d'un modèle entraîné. Toutes les architectures n'enchaînent
            pas exactement ces couches dans cet ordre.
          </p>
        </div>

        <dl
          data-stagger
          className="mt-20 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {notions.map((n) => (
            <div
              data-item
              key={n.k}
              className="bg-forest p-6 transition-colors hover:bg-deep sm:p-7"
            >
              <dt className="eyebrow text-sun">{n.k}</dt>
              <dd className="mt-4">
                <p className="display h-md !text-2xl">{n.t}</p>
                <p className="mt-3 text-sm text-paper/75">{n.d}</p>
              </dd>
            </div>
          ))}
        </dl>

        <div data-reveal className="mt-14 grid gap-6 md:grid-cols-2">
          <figure className="rounded-2xl bg-night/60 p-6 ring-1 ring-white/10">
            <div className="relative aspect-[16/8] rounded-lg bg-forest/60">
              <div className="absolute inset-0 flex items-center justify-center gap-4">
                <Bottle className="h-[80%]" />
              </div>
              <span className="eyebrow absolute bottom-3 right-3 rounded-full bg-sun px-3 py-1 !text-[0.65rem] text-night">
                → Plastique
              </span>
            </div>
            <figcaption className="mt-4">
              <strong className="text-sun">Classification.</strong> Une
              étiquette pour toute l'image.
            </figcaption>
          </figure>
          <figure className="rounded-2xl bg-night/60 p-6 ring-1 ring-white/10">
            <div className="relative aspect-[16/8] rounded-lg bg-forest/60">
              {[
                ["6%", "14%", "28%", "70%", "Verre", "#4CC9F0"],
                ["38%", "30%", "26%", "56%", "Métal", "#F9C74F"],
                ["68%", "10%", "26%", "74%", "Carton", "#40916C"],
              ].map(([l, t, w, h, c, col]) => (
                <div
                  key={c}
                  className="absolute border-2"
                  style={{
                    left: l,
                    top: t,
                    width: w,
                    height: h,
                    borderColor: col,
                  }}
                >
                  <span
                    className="eyebrow absolute -top-5 left-[-2px] px-1.5 !text-[0.6rem] text-night"
                    style={{ background: col }}
                  >
                    {c}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="mt-4">
              <strong className="text-cyan">Détection.</strong> Plusieurs
              objets, chacun localisé par une boîte et une classe. Deux tâches
              différentes.
            </figcaption>
          </figure>
        </div>

        <div
          data-reveal
          className="mt-16 rounded-3xl bg-night/70 p-6 ring-1 ring-white/10 sm:p-9"
        >
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-3 text-sun">
              Modèle entraîné · 9 catégories
            </p>
            <h3 className="display h-md">Essayez le classificateur.</h3>
            <p className="mt-3 text-sm text-mist">
              Choisissez une photo de déchet : le CNN entraîné analyse l’image
              et propose ses trois catégories les plus probables.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <label
                htmlFor="waste-image"
                className="mb-2 block text-sm font-semibold"
              >
                Photo à analyser
              </label>
              <input
                id="waste-image"
                type="file"
                accept=".jpg,.jpeg,.png,.bmp"
                onChange={(event) => {
                  const selected = event.target.files?.[0] ?? null
                  setFile(selected)
                  setPrediction(null)
                  setError(
                    selected && selected.size > 10 * 1024 * 1024
                      ? "Le fichier dépasse la limite de 10 Mo."
                      : selected &&
                          !["image/jpeg", "image/png", "image/bmp"].includes(
                            selected.type,
                          )
                        ? "Formats acceptés : JPG, PNG ou BMP."
                        : null,
                  )
                  if (
                    selected &&
                    (selected.size > 10 * 1024 * 1024 ||
                      !["image/jpeg", "image/png", "image/bmp"].includes(
                        selected.type,
                      ))
                  ) {
                    setFile(null)
                    event.target.value = ""
                  }
                }}
                className="block w-full rounded-xl border border-white/15 bg-forest p-3 text-sm text-paper file:mr-4 file:rounded-full file:border-0 file:bg-sun file:px-4 file:py-2 file:font-semibold file:text-night"
              />
              <p className="mt-2 text-xs text-mist">
                JPG, PNG ou BMP · 10 Mo maximum
              </p>
              <button
                type="button"
                onClick={classifyImage}
                disabled={!file || isLoading}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-sun px-6 py-3 font-semibold text-night transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? "Analyse en cours…" : "Analyser l’image"}
              </button>
              {error && (
                <p role="alert" className="mt-4 text-sm text-rose-300">
                  {error}
                </p>
              )}
            </div>

            <div className="min-h-56 rounded-2xl bg-forest/60 p-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Image sélectionnée pour la classification"
                  className="mx-auto max-h-56 rounded-xl object-contain"
                />
              ) : (
                <p className="flex min-h-48 items-center justify-center text-center text-sm text-mist">
                  L’aperçu de votre image apparaîtra ici.
                </p>
              )}
              {prediction && (
                <div
                  aria-live="polite"
                  className="mt-4 border-t border-white/10 pt-4"
                >
                  <p className="text-lg font-semibold text-sun">
                    {CLASS_LABELS[prediction.classe] ?? prediction.classe}
                    <span className="ml-2 text-sm text-paper">
                      {Math.round(prediction.confiance * 100)} %
                    </span>
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wider text-mist">
                    Autres hypothèses
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {prediction.top3.slice(1).map((item) => (
                      <li
                        key={item.classe}
                        className="rounded-full bg-night px-3 py-1 text-xs text-paper"
                      >
                        {CLASS_LABELS[item.classe] ?? item.classe} ·{" "}
                        {Math.round(item.probabilite * 100)} %
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
