import { useEffect } from "react"
import { initSmoothScroll, ScrollTrigger } from "../lib/motion"
import Nav from "../components/Nav"
import Hero from "../components/Hero"
import Problem from "../components/Problem"
import Qqoqcp from "../components/Qqoqcp"
import Workflow from "../components/Workflow"
import DeepLearning from "../components/DeepLearning"
import Constraints from "../components/Constraints"
import Footer from "../components/Footer"

export default function WasteProjectPage() {
  useEffect(() => {
    document.documentElement.lang = "fr"
    const destroy = initSmoothScroll()
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener("load", refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      window.removeEventListener("load", refresh)
      destroy()
    }
  }, [])

  return (
    <>
      <a
        href="#probleme"
        className="fixed left-4 top-4 z-[60] -translate-y-20 rounded-full bg-sun px-4 py-2 font-semibold text-night focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Qqoqcp />
        <Workflow />
        <DeepLearning />
        <Constraints />
      </main>
      <Footer />
    </>
  )
}
