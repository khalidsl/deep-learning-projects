import { useRef } from 'react'
import { revealByAttributes, useMotion } from '../lib/motion'

const panels = [
  { n: 'A', k: 'Qualité des données', d: "Les images d'entraînement doivent représenter des objets variés, sous différents éclairages, orientations et arrière-plans. Un modèle ne généralise que ce qu'il a vu." },
  { n: 'B', k: "Vitesse d'inférence", d: "Le modèle doit traiter les images assez vite pour la vitesse du convoyeur visée et les contraintes matérielles du site." },
  { n: 'C', k: 'Supervision humaine', d: "Les opérateurs restent essentiels pour le contrôle qualité, la gestion des exceptions et l'amélioration continue du système." },
]

export default function Constraints() {
  const root = useRef<HTMLElement>(null)
  useMotion(root, ({ motion }, el) => {
    if (motion) revealByAttributes(el)
  })
  return (
    <section ref={root} id="terrain" aria-labelledby="ct-title" className="section-y relative overflow-hidden bg-night text-paper">
      <div aria-hidden="true" className="absolute -right-40 top-20 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(76,201,240,.18),transparent_65%)]" />
      <div className="wrap relative">
        <p data-reveal className="eyebrow mb-6 text-cyan">05 — Du modèle au terrain</p>
        <h2 id="ct-title" data-headline className="display h-lg max-w-4xl">Un bon modèle ne suffit pas.</h2>

        <div data-stagger className="mt-16 divide-y divide-white/15 border-y border-white/15">
          {panels.map((p) => (
            <article key={p.k} data-item className="group grid gap-4 py-10 transition-colors hover:bg-white/[0.03] lg:grid-cols-12 lg:gap-10 lg:py-14">
              <span className="display text-5xl text-white/25 transition-colors group-hover:text-sun lg:col-span-2 lg:text-7xl" aria-hidden="true">{p.n}</span>
              <h3 className="display h-md !text-3xl lg:col-span-4 lg:!text-4xl">{p.k}</h3>
              <p className="max-w-xl text-mist lg:col-span-6">{p.d}</p>
            </article>
          ))}
        </div>

        <p data-reveal className="mt-8 max-w-2xl text-sm text-mist">
          Aucune performance réelle n'est annoncée ici : elle ne peut être affirmée qu'à partir de mesures sur des données et un matériel donnés, avec leur source.
        </p>

        <blockquote data-headline className="display mt-24 text-[clamp(2.4rem,6.5vw,6.5rem)] leading-[1.02] lg:mt-36">
          L'IA assiste l'opérateur.
          <br />
          <span className="text-sun">Elle ne le remplace pas.</span>
        </blockquote>
      </div>
    </section>
  )
}
