import { lazy, Suspense, useEffect } from "react"

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom"

const HomePage = lazy(() => import("./pages/HomePage"))
const LiveAnalysisPage = lazy(() => import("./pages/LiveAnalysisPage"))
const PlantVillagePage = lazy(() => import("./pages/PlantVillagePage"))
const WasteProjectPage = lazy(() => import("./pages/WasteProjectPage"))

const pageTitles: Record<string, string> = {
  "/": "Deep Learning — Khalid Salhi",

  "/projets/dechets": "Tri des déchets par CNN — Khalid Salhi",

  "/projets/plantvillage": "PlantVillage — Khalid Salhi",

  "/projets/analyse-en-direct": "Analyse en direct — Khalid Salhi",
}

function PageEffects() {
  const location = useLocation()

  useEffect(() => {
    document.documentElement.lang = "fr"

    document.title = pageTitles[location.pathname] ?? "Projets Deep Learning"

    if (location.hash) {
      window.requestAnimationFrame(() => {
        document

          .getElementById(location.hash.slice(1))

          ?.scrollIntoView({ behavior: "smooth" })
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.hash, location.pathname])

  return null
}

function NotFoundPage() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-6 text-ink">
      <div className="max-w-lg text-center">
        <p className="eyebrow text-deep">404 · Page introuvable</p>
        <h1 className="display mt-5 text-5xl text-forest">
          Cette page n’existe pas.
        </h1>
        <Link to="/" className="btn mt-8 bg-forest text-white hover:bg-deep">
          Retour à l’accueil
        </Link>
      </div>
    </main>
  )
}

function AppRoutes() {
  return (
    <>
      <PageEffects />
      <Suspense
        fallback={
          <main className="grid min-h-svh place-items-center bg-paper text-forest">
            <p className="eyebrow">Chargement du projet…</p>
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projets/dechets" element={<WasteProjectPage />} />
          <Route path="/projets/plantvillage" element={<PlantVillagePage />} />
          <Route
            path="/projets/analyse-en-direct"
            element={<LiveAnalysisPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
