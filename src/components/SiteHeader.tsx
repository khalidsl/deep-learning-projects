import { useState } from "react"

import { Link } from "react-router-dom"

const links = [
  { to: "/#approach", label: "Approche" },

  { to: "/#projects", label: "Projets" },

  { to: "/#roadmap", label: "Suite" },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-paper/90 text-ink backdrop-blur-xl">
      <nav
        aria-label="Navigation principale"
        className="wrap flex min-h-18 items-center justify-between gap-6"
      >
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-10 rotate-[-4deg] place-items-center rounded-[1.1rem] bg-fresh font-mono text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(98,88,245,0.9)] transition group-hover:rotate-0">
            KS
          </span>
          <span>
            <span className="block text-sm font-bold tracking-wide">
              DEEP LEARNING
            </span>
            <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-ink-soft">
              Projets de Master
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-ink-soft transition hover:text-fresh"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/projets/analyse-en-direct"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-fresh"
          >
            Analyse en direct
          </Link>
        </div>

        <button
          type="button"
          className="rounded-full border border-forest/15 px-4 py-2 text-sm font-semibold md:hidden"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Fermer" : "Menu"}
        </button>
      </nav>
      {menuOpen && (
        <div id="site-menu" className="wrap pb-4 md:hidden">
          <div className="flex flex-col gap-1 rounded-2xl border border-forest/10 bg-white p-2 shadow-lg">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm hover:bg-paper"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/projets/analyse-en-direct"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-paper"
            >
              Analyse en direct
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
