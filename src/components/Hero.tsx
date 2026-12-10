import { useRef } from 'react'
import { gsap, scrollToTarget, useMotion } from '../lib/motion'
import SplineStage from './SplineStage'

const stats = [
  [4, 'matières ciblées'],
  [4, 'étapes du workflow'],
  [6, 'étapes du schéma CNN'],
] as const

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useMotion(root, ({ motion }, el) => {
    if (!motion) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from('[data-h] span.line-in', { yPercent: 110, duration: 1.5, stagger: 0.12 })
      .from('[data-hero-fade]', { opacity: 0, y: 24, duration: 1, stagger: 0.1, ease: 'power3.out' }, '-=1')
      .from('[data-stage]', { opacity: 0, scale: 0.96, duration: 1.6 }, 0.1)

    el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => {
      const end = Number(n.dataset.count)
      const o = { v: 0 }
      n.textContent = '0'
      gsap.to(o, { v: end, duration: 1.8, delay: 0.8, ease: 'power2.out', onUpdate: () => (n.textContent = String(Math.round(o.v))) })
    })

    gsap.to('[data-stage]', {
      yPercent: 8,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night text-paper">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_75%_40%,#1B4332_0%,#101A17_70%)]" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_60%_at_60%_40%,#000,transparent)]" aria-hidden="true" />

      <div data-stage className="absolute inset-x-0 bottom-[18%] top-[48%] -z-0 lg:inset-y-0 lg:left-[38%] lg:right-0">
        <SplineStage />
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32 lg:pt-28">
        <p data-hero-fade className="eyebrow mb-6 flex items-center gap-3 text-sun">
          <span aria-hidden="true" className="h-px w-8 bg-sun" /> Artificial Intelligence / Sustainability
        </p>
        <h1 id="hero-title" data-h className="display h-xl max-w-[14ch] lg:max-w-[11ch]">
          <span className="block overflow-hidden pb-[0.08em]"><span className="line-in block">Et si l'IA</span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span className="line-in block">pouvait <em className="text-sun">mieux</em></span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span className="line-in block">trier nos déchets&nbsp;?</span></span>
        </h1>
        <p data-hero-fade className="mt-7 max-w-md text-base leading-relaxed text-paper/80 sm:text-lg">
          Du problème métier au Deep Learning, comprendre comment la vision par ordinateur transforme le tri des déchets.
        </p>
        <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
          <a href="#probleme" onClick={(e) => { e.preventDefault(); scrollToTarget('#probleme') }} className="btn bg-sun text-night hover:bg-white">
            Explorer le projet <span aria-hidden="true">↓</span>
          </a>
          <a href="#deep-learning" onClick={(e) => { e.preventDefault(); scrollToTarget('#deep-learning') }} className="btn text-paper ring-1 ring-white/30 hover:bg-white/10">
            Comprendre le modèle
          </a>
        </div>
      </div>

      <div className="wrap relative z-10 pb-8">
        <div className="flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div data-hero-fade>
            <p className="font-medium">Khalid Salhi</p>
            <p className="text-sm text-mist">Master Intelligence Artificielle &amp; Big Data</p>
          </div>
          <dl data-hero-fade className="flex gap-6 sm:gap-10">
            {stats.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="display text-4xl text-cyan"><span data-count={n}>{n}</span></dd>
                <p aria-hidden="true" className="max-w-[9rem] text-xs leading-tight text-mist">{l}</p>
              </div>
            ))}
          </dl>
          <a data-hero-fade href="#probleme" onClick={(e) => { e.preventDefault(); scrollToTarget('#probleme') }} className="eyebrow hidden items-center gap-3 text-mist hover:text-white sm:flex" aria-label="Défiler vers la section suivante">
            Défiler
            <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-white/20">
              <span className="anim absolute inset-x-0 top-0 h-4 bg-sun [animation:bob_1.6s_ease-in-out_infinite]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
