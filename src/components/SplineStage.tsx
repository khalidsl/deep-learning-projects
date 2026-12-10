import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '../lib/motion'
import ConveyorFallback from './ConveyorFallback'

/*
 * ── SPLINE REPLACEMENT POINT ──────────────────────────────────────────
 * Set VITE_SPLINE_SCENE in a `.env` file to your exported scene URL
 * (Spline → Export → Code → React → copy the `scene.splinecode` URL).
 * Without it, the CSS/SVG fallback below is displayed and labelled as such.
 */
const SCENE = (import.meta.env.VITE_SPLINE_SCENE as string | undefined)?.trim()
const Spline = lazy(() => import('@splinetool/react-spline'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

type SplineApp = { setVariable?: (name: string, value: number) => void }

export default function SplineStage() {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const app = useRef<SplineApp | null>(null)

  const enabled = Boolean(SCENE) && !failed

  useEffect(() => {
    if (!SCENE || !host.current) return
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (conn?.saveData || !hasWebGL()) {
      setFailed(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(host.current)
    return () => io.disconnect()
  }, [])

  // Scroll-linked: feeds a Number variable named "scroll" (0 → 1) into the scene.
  useEffect(() => {
    if (!ready) return
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: '+=1200',
      onUpdate: (self) => {
        try {
          app.current?.setVariable?.('scroll', self.progress)
        } catch {
          /* variable not defined in the scene */
        }
      },
    })
    return () => st.kill()
  }, [ready])

  return (
    <div ref={host} className="relative h-full w-full">
      {!(enabled && ready) && <ConveyorFallback />}
      {enabled && visible && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <ErrorCatcher onError={() => setFailed(true)}>
            <Suspense fallback={null}>
              <Spline
                scene={SCENE!}
                onLoad={(s: unknown) => {
                  app.current = s as SplineApp
                  setReady(true)
                }}
              />
            </Suspense>
          </ErrorCatcher>
        </div>
      )}
    </div>
  )
}

import { Component, type ReactNode } from 'react'
class ErrorCatcher extends Component<{ children: ReactNode; onError: () => void }, { bad: boolean }> {
  state = { bad: false }
  static getDerivedStateFromError() {
    return { bad: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.bad ? null : this.props.children
  }
}
