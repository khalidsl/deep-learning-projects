import { useRef } from 'react'
import { revealByAttributes, scrollToTarget, useMotion } from '../lib/motion'
import { Bottle, Box, Can, Jar } from './WasteObjects'

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  useMotion(root, ({ motion }, el) => {
    if (motion) revealByAttributes(el)
  })
  return (
    <>
      <section ref={root} aria-labelledby="end-title" className="section-y relative overflow-hidden bg-paper">
        <div className="wrap">
          <p data-reveal className="eyebrow mb-6 text-deep">06 — En conclusion</p>
          <h2 id="end-title" data-headline className="display h-lg max-w-5xl text-forest">
            Un tri plus intelligent commence par une meilleure compréhension des <em className="text-fresh">données</em>.
          </h2>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-forest text-paper">
        <div className="wrap relative z-10 grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-sun">Projet académique</p>
            <p className="display h-md mt-4 max-w-xl !text-3xl sm:!text-4xl">Trier les déchets grâce à l'IA : du problème métier au Deep Learning</p>
            <p className="mt-6 font-medium">Khalid Salhi</p>
            <p className="text-mist">Master Intelligence Artificielle &amp; Big Data</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:justify-between">
            <a href="https://github.com/khalidsl" target="_blank" rel="noopener noreferrer" className="btn bg-paper text-forest hover:bg-sun">
              GitHub · khalidsl <span aria-hidden="true">↗</span>
            </a>
            <button type="button" onClick={() => scrollToTarget(0)} className="btn text-paper ring-1 ring-white/30 hover:bg-white/10">
              Retour en haut <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="relative h-24 overflow-hidden border-t border-white/10">
          <div className="absolute inset-x-0 bottom-0 h-3 bg-night/60 belt-lines" />
          <div className="drift absolute bottom-3 left-0 flex w-[200%] items-end justify-around">
            {Array.from({ length: 2 }).flatMap((_, k) => [Bottle, Can, Box, Jar].map((I, j) => <I key={`${k}${j}`} className="h-12 w-auto opacity-70" />))}
          </div>
        </div>
        <p className="wrap relative z-10 py-5 text-xs text-mist">© 2026 Khalid Salhi — Projet universitaire. Les schémas sont illustratifs ; aucune donnée de performance n'est présentée.</p>
      </footer>
    </>
  )
}
