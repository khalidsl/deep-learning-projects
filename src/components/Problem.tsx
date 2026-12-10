import { useRef } from 'react'
import { revealByAttributes, useMotion } from '../lib/motion'
import { Bottle, Box, Can, Jar } from './WasteObjects'

const challenges = [
  { n: '01', t: 'Des objets qui se ressemblent', d: "Une bouteille transparente et un bocal en verre, un emballage froissé et un carton : l'apparence ne suffit pas toujours à distinguer deux matières." },
  { n: '02', t: 'Un flux rapide', d: "Les déchets défilent sur le convoyeur, parfois superposés ou partiellement cachés. Le temps de décision est court." },
  { n: '03', t: 'La contamination par erreur', d: "Un objet mal classé finit dans le mauvais flux et peut dégrader la qualité de la matière recyclable." },
]

export default function Problem() {
  const root = useRef<HTMLElement>(null)
  useMotion(root, ({ motion }, el) => {
    if (motion) revealByAttributes(el)
  })

  return (
    <section ref={root} id="probleme" aria-labelledby="pb-title" className="section-y relative bg-paper">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow mb-6 text-deep">01 — Le problème métier</p>
          <h2 id="pb-title" data-headline className="display h-lg text-forest">Le tri commence bien avant le recyclage.</h2>
          <p data-reveal className="mt-8 max-w-md text-lg text-ink-soft">
            Le tri manuel est répétitif, difficile à faire monter en charge et exposé à l'erreur humaine, selon l'environnement. Avant de recycler, il faut d'abord <strong className="font-semibold text-ink">reconnaître</strong> la matière.
          </p>
        </div>

        <figure className="lg:col-span-7 lg:-mr-10">
          <div data-clip className="relative aspect-[4/3] overflow-hidden rounded-none bg-forest sm:aspect-[16/11]">
            <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_30%,#2D6A4F,#1B4332_70%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-night/70" />
            <div className="belt-lines absolute inset-x-0 bottom-0 h-1/3" />
            <div className="absolute bottom-[26%] left-[6%] flex w-[88%] items-end justify-between gap-1">
              <Bottle className="w-[11%]" />
              <Jar className="-ml-[3%] w-[13%]" />
              <Can className="w-[12%] -rotate-12" />
              <Box className="-ml-[4%] w-[19%]" />
              <Bottle className="-ml-[3%] w-[10%] rotate-[24deg] opacity-80" />
              <Can className="w-[11%]" />
            </div>
            <div className="absolute left-[30%] top-[16%] h-[48%] w-[22%] rounded-sm border-2 border-dashed border-sun" aria-hidden="true">
              <span className="eyebrow absolute -top-6 left-0 whitespace-nowrap bg-sun px-2 py-0.5 !text-[0.6rem] text-night">objet ambigu ?</span>
            </div>
            <span className="eyebrow absolute left-4 top-4 flex items-center gap-2 text-paper"><span className="size-2 rounded-full bg-cyan anim [animation:bob_1.4s_ease-in-out_infinite]" aria-hidden="true" />Vue caméra · schéma illustratif</span>
          </div>
          <figcaption className="mt-3 text-sm text-ink-soft">Représentation schématique d'un flux de déchets mélangés — non issue de données réelles.</figcaption>
        </figure>
      </div>

      <div className="wrap mt-20 lg:mt-28">
        <h3 className="sr-only">Trois défis visuels</h3>
        <ol data-stagger className="grid gap-px overflow-hidden bg-forest/15 md:grid-cols-3">
          {challenges.map((c) => (
            <li key={c.n} data-item className="group relative bg-paper p-7 transition-colors duration-500 hover:bg-forest hover:text-paper sm:p-9">
              <span className="eyebrow text-fresh transition-colors group-hover:text-sun">{c.n}</span>
              <p className="display h-md mt-10 text-forest transition-colors group-hover:text-paper">{c.t}</p>
              <p className="mt-4 text-ink-soft transition-colors group-hover:text-mist">{c.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
