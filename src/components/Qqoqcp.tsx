import { useRef } from 'react'
import { revealByAttributes, useMotion } from '../lib/motion'

const chain = ['Capture caméra', 'Prétraitement', 'Inférence IA', 'Classification / détection', 'Mécanisme de tri', 'Contrôle humain']

export default function Qqoqcp() {
  const root = useRef<HTMLElement>(null)
  useMotion(root, ({ motion }, el) => {
    if (motion) revealByAttributes(el)
  })

  const base = 'group relative overflow-hidden p-7 sm:p-9 transition-all duration-500 focus-within:-translate-y-1 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(16,26,23,.6)]'

  return (
    <section ref={root} id="qqoqcp" aria-labelledby="qq-title" className="section-y bg-[#E3EFE8]">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6 text-deep">02 — Analyse QQOQCP</p>
            <h2 id="qq-title" data-headline className="display h-lg text-forest">Cinq questions pour cadrer le besoin.</h2>
          </div>
          <p data-reveal className="max-w-md text-ink-soft lg:col-span-5 lg:justify-self-end">
            Avant tout modèle, une analyse métier : que faut-il reconnaître, pour qui, où, comment et pourquoi.
          </p>
        </div>

        <div data-stagger className="mt-14 grid gap-4 md:grid-cols-6">
          <article data-item tabIndex={0} className={`${base} bg-forest text-paper md:col-span-4`}>
            <p className="eyebrow text-sun">Quoi ?</p>
            <h3 className="display h-md mt-6 max-w-lg">Classer des déchets à partir d'images.</h3>
            <p className="mt-4 max-w-lg text-mist">Catégories visées, par exemple : plastique, carton, métal et verre.</p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Catégories">
              {['Plastique', 'Carton', 'Métal', 'Verre'].map((c) => (
                <li key={c} className="rounded-full px-4 py-1.5 text-sm ring-1 ring-white/25 transition group-hover:bg-sun group-hover:text-night group-hover:ring-sun">{c}</li>
              ))}
            </ul>
          </article>

          <article data-item tabIndex={0} className={`${base} bg-paper md:col-span-2`}>
            <p className="eyebrow text-deep">Qui ?</p>
            <h3 className="display h-md mt-6 text-forest">Les acteurs du tri.</h3>
            <ul className="mt-5 space-y-2 text-ink-soft">
              {['Opérateurs de tri', 'Experts du recyclage', 'Développeurs en vision par ordinateur', 'Personnel de contrôle qualité'].map((x) => (
                <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-fresh" />{x}</li>
              ))}
            </ul>
          </article>

          <article data-item tabIndex={0} className={`${base} bg-paper md:col-span-3`}>
            <p className="eyebrow text-deep">Où et quand ?</p>
            <h3 className="display h-md mt-6 text-forest">Sur le convoyeur, pendant le tri.</h3>
            <p className="mt-4 text-ink-soft">Dans un centre de tri, l'analyse d'image a lieu au fil de l'eau, quand les objets défilent sous la caméra.</p>
            <p className="mt-5 border-l-4 border-sun bg-sun/15 p-4 text-sm text-ink">
              <strong className="eyebrow mb-1 block text-[0.65rem]">Scénario illustratif</strong>
              Un centre de tri à Bordeaux est utilisé ici comme exemple. Ce n'est pas un déploiement vérifié.
            </p>
          </article>

          <article data-item tabIndex={0} className={`${base} bg-night text-paper md:col-span-3`}>
            <p className="eyebrow text-cyan">Pourquoi ?</p>
            <h3 className="display h-md mt-6">Aider, pas improviser.</h3>
            <ul className="mt-5 space-y-3 text-mist">
              <li>Améliorer la régularité du tri</li>
              <li>Assister les opérateurs</li>
              <li>Favoriser la récupération des matières recyclables</li>
            </ul>
          </article>

          <article data-item tabIndex={0} className={`${base} bg-paper md:col-span-6`}>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow text-deep">Comment ?</p>
                <h3 className="display h-md mt-6 text-forest">Une chaîne en six temps.</h3>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {chain.map((c, i) => (
                  <li key={c} className="flex items-center gap-3 rounded-xl bg-[#E3EFE8] px-4 py-3 text-sm font-medium text-forest transition group-hover:bg-forest/10">
                    <span className="eyebrow grid size-7 shrink-0 place-items-center rounded-full bg-forest !text-[0.65rem] text-sun">{i + 1}</span>
                    {c}
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
