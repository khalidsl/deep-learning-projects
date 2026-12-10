import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/motion'
import StageArt from './StageArt'

const stages = [
  { k: 'Capture', t: 'Une caméra regarde le flux.', d: "Une caméra capture l'image des déchets qui défilent sur le convoyeur." },
  { k: 'Analyse IA', t: 'Le modèle interprète l’image.', d: "Le modèle de vision par ordinateur analyse l'image et prédit une classe, ou repère des objets, selon le type de modèle." },
  { k: 'Tri mécanique', t: 'Un geste vers la bonne sortie.', d: "Un système de tri, ici hypothétique, dirige l'objet vers la zone de collecte appropriée." },
  { k: 'Contrôle humain', t: "L'opérateur garde la main.", d: "Un opérateur vérifie la qualité et traite les cas ambigus que le modèle ne tranche pas." },
]

const DESKTOP = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'

export default function Workflow() {
  const section = useRef<HTMLElement>(null)
  const pinEl = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP)
    const on = () => setPinned(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useLayoutEffect(() => {
    if (!pinned || !pinEl.current) return
    const ctx = gsap.context(() => {
      let last = -1
      ScrollTrigger.create({
        trigger: pinEl.current,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          gsap.set(bar.current, { scaleY: self.progress })
          gsap.set(art.current, { rotateY: -6 + self.progress * 12, scale: 1 + Math.sin(self.progress * Math.PI * 4) * 0.015 })
          const idx = Math.min(3, Math.floor(self.progress * 4))
          if (idx !== last) {
            last = idx
            setActive(idx)
          }
        },
      })
    }, section)
    return () => {
      ctx.revert()
      setActive(0)
    }
  }, [pinned])

  return (
    <section ref={section} id="workflow" aria-labelledby="wf-title" className="relative bg-night text-paper">
      <div ref={pinEl} className={pinned ? 'flex h-svh flex-col justify-center overflow-hidden py-10' : 'section-y'}>
        <div className="wrap w-full">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow mb-4 text-sun">03 — Workflow</p>
              <h2 id="wf-title" className="display h-lg">De la caméra au contrôle.</h2>
            </div>
            <p className="max-w-sm text-mist">Quatre étapes reliées. Schéma pédagogique d'une chaîne de tri assistée par IA.</p>
          </div>

          <div className={pinned ? 'mt-8 grid grid-cols-12 gap-10' : 'mt-14'}>
            {pinned && (
              <div className="relative col-span-5 pl-8" aria-hidden="false">
                <div className="absolute bottom-2 left-0 top-2 w-px bg-white/15" aria-hidden="true">
                  <div ref={bar} className="h-full origin-top scale-y-0 bg-sun" />
                </div>
              </div>
            )}
            <ol className={pinned ? 'col-span-5 col-start-1 row-start-1 space-y-2 pl-8' : 'space-y-20 lg:space-y-0'}>
              {stages.map((s, i) => {
                const on = !pinned || active === i
                return (
                  <li key={s.k} aria-current={pinned && active === i ? 'step' : undefined} className={pinned ? `transition-all duration-500 ${on ? 'opacity-100' : 'opacity-35'}` : 'grid items-center gap-8 md:grid-cols-2'}>
                    <div className={pinned ? `border-l-2 py-3 pl-6 -ml-8 ${on ? 'border-sun' : 'border-transparent'}` : ''}>
                      <p className="eyebrow flex items-center gap-3 text-cyan">
                        <span className={`display text-5xl leading-none transition-colors ${on ? 'text-sun' : 'text-white/30'}`}>0{i + 1}</span> Étape {i + 1} — {s.k}
                      </p>
                      <h3 className="display h-md mt-4">{s.t}</h3>
                      <p className={`mt-3 max-w-md text-mist ${pinned && !on ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-48'} transition-all duration-500`}>{s.d}</p>
                    </div>
                    {!pinned && (
                      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-forest/60 p-3 ring-1 ring-white/10">
                        <StageArt i={i} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
            {pinned && (
              <div className="col-span-7 col-start-6 row-start-1 [perspective:1200px]" aria-hidden="true">
                <div ref={art} className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[radial-gradient(70%_70%_at_50%_30%,#1B4332,#0c1411)] p-6 ring-1 ring-white/10">
                  {stages.map((_, i) => (
                    <div key={i} className={`absolute inset-6 transition-all duration-700 ease-out ${active === i ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'}`}>
                      <StageArt i={i} />
                    </div>
                  ))}
                  <div className="eyebrow absolute right-5 top-4 text-mist">Étape {active + 1} / 4</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
