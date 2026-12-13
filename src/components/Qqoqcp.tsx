import { useRef } from "react"

import { revealByAttributes, useMotion } from "../lib/motion"

const chain = [
  "Capture caméra",

  "Prétraitement",

  "Inférence IA",

  "Classification / détection",

  "Mécanisme de tri",

  "Contrôle humain",
]

const row =
  "grid gap-3 rounded-2xl bg-white/70 p-5 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-center sm:gap-6"

export default function Qqoqcp() {
  const root = useRef<HTMLElement>(null)

  useMotion(root, ({ motion }, el) => {
    if (motion) revealByAttributes(el)
  })

  return (
    <section
      ref={root}
      id="qqoqcp"
      aria-labelledby="qq-title"
      className="section-y bg-[#E3EFE8]"
    >
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6 text-deep">
              02 — Analyse QQOQCP
            </p>
            <h2
              id="qq-title"
              data-headline
              className="display h-lg text-forest"
            >
              Six questions pour cadrer le besoin.
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-md text-ink-soft lg:col-span-5 lg:justify-self-end"
          >
            Avant tout modèle, une analyse métier : que faut-il reconnaître,
            pour qui, où, quand, comment et pourquoi ?
          </p>
        </div>

        <div data-stagger className="mt-12 space-y-3">
          <article data-item tabIndex={0} className={row}>
            <h3 className="eyebrow text-deep">Quoi ?</h3>
            <p className="text-ink">
              Classer des déchets à partir d’images : plastique, carton, métal
              et verre, entre autres.
            </p>
          </article>

          <article data-item tabIndex={0} className={row}>
            <h3 className="eyebrow text-deep">Qui ?</h3>
            <p className="text-ink">
              Opérateurs de tri, experts du recyclage, équipes de vision par
              ordinateur et personnel de contrôle qualité.
            </p>
          </article>

          <article data-item tabIndex={0} className={row}>
            <h3 className="eyebrow text-deep">Où ?</h3>
            <p className="text-ink">
              Sur un convoyeur, dans un centre de tri. Bordeaux est uniquement
              un scénario illustratif, pas un déploiement vérifié.
            </p>
          </article>

          <article data-item tabIndex={0} className={row}>
            <h3 className="eyebrow text-deep">Quand ?</h3>
            <p className="text-ink">
              Pendant le passage des déchets devant la caméra, au fil du tri.
            </p>
          </article>

          <article data-item tabIndex={0} className={row}>
            <h3 className="eyebrow text-deep">Comment ?</h3>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium text-forest">
              {chain.map((step, index) => (
                <li key={step} className="inline-flex items-center gap-2">
                  <span>{step}</span>
                  {index < chain.length - 1 && (
                    <span aria-hidden="true" className="text-fresh">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </article>

          <article data-item tabIndex={0} className={row}>
            <h3 className="eyebrow text-deep">Pourquoi ?</h3>
            <p className="text-ink">
              Améliorer la régularité du tri, assister les opérateurs et
              favoriser la récupération des matières recyclables.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
