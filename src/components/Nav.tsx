import { useState } from "react"
import { Link } from "react-router-dom"
import { scrollToTarget } from "../lib/motion"

const links = [
  ["#probleme", "Problème"],
  ["#qqoqcp", "QQOQCP"],
  ["#workflow", "Workflow"],
  ["#deep-learning", "Deep Learning"],
  ["#terrain", "Terrain"],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(href)
  }
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-paper mix-blend-normal">
      <nav
        aria-label="Navigation principale"
        className="wrap flex items-center justify-between py-4"
      >
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-full bg-night/60 py-2 pl-3 pr-4 backdrop-blur-md ring-1 ring-white/10"
          >
            <span aria-hidden="true" className="size-2.5 rounded-full bg-sun" />
            <span className="eyebrow !text-[0.68rem]">Deep Learning</span>
          </Link>
          <Link
            to="/projets/analyse-en-direct"
            className="hidden rounded-full bg-sun px-3 py-2 text-xs font-semibold text-night sm:inline-flex"
          >
            Analyse en direct
          </Link>
        </div>
        <ul className="hidden items-center gap-1 rounded-full bg-night/60 p-1.5 backdrop-blur-md ring-1 ring-white/10 md:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => go(e, href)}
                className="block rounded-full px-4 py-2 text-sm text-paper/85 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="rounded-full bg-night/70 px-4 py-2 text-sm backdrop-blur-md ring-1 ring-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Fermer" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="menu-mobile" className="wrap md:hidden">
          <div className="flex flex-col rounded-2xl bg-night/95 p-2 ring-1 ring-white/10 backdrop-blur-md">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => go(e, href)}
                  className="block rounded-xl px-4 py-3 text-base hover:bg-white/10"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/projets/analyse-en-direct"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base text-sun hover:bg-white/10"
              >
                Analyse en direct
              </Link>
            </li>
          </div>
        </ul>
      )}
    </header>
  )
}
