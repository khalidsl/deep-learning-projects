import { Link } from "react-router-dom"

import SiteHeader from "../components/SiteHeader"

const projects = [
  {
    number: "01",

    category: "Classification · CNN",

    title: "Tri intelligent des déchets",

    description:
      "Un réseau convolutif classe une photo parmi neuf catégories de déchets et présente ses hypothèses principales.",

    route: "/projets/dechets",

    status: "Démonstrateur disponible",

    metric: "9 catégories",

    accent: "bg-white",

    graphic: "waste",
  },

  {
    number: "02",

    category: "Vision · Transfer learning",

    title: "Maladies des plantes",

    description:
      "Étude comparative de modèles entraînés sur PlantVillage pour reconnaître des maladies sur des feuilles.",

    route: "/projets/plantvillage",

    status: "Projet évalué · intégration du modèle à venir",

    metric: "38 classes",

    accent: "bg-white",

    graphic: "plant",
  },
]

function ProjectGraphic({ type }: { type: string }) {
  if (type === "plant") {
    return (
      <div
        aria-hidden="true"
        className="relative grid h-56 place-items-center overflow-hidden rounded-[1.5rem] bg-[#dfe0fb]"
      >
        <div className="absolute -right-10 -top-16 size-56 rounded-full border border-deep/15" />
        <div className="absolute -right-2 -top-8 size-40 rounded-full border border-deep/15" />
        <div className="absolute left-[18%] top-[18%] h-40 w-1 rotate-[38deg] rounded-full bg-[#345f45]" />
        <div className="absolute left-[27%] top-[24%] h-16 w-24 -rotate-12 rounded-[100%_0_100%_0] bg-[#54a36f] shadow-lg" />
        <div className="absolute bottom-[21%] right-[24%] h-16 w-24 rotate-[78deg] rounded-[100%_0_100%_0] bg-[#7bbd76] shadow-lg" />
        <div className="absolute bottom-[25%] left-[35%] h-12 w-20 rotate-[28deg] rounded-[100%_0_100%_0] bg-[#9cce8b]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 font-mono text-[0.65rem] text-forest">
          PLANTVILLAGE · 38 CLASSES
        </span>
        <span className="absolute bottom-4 right-4 rotate-[-5deg] rounded-xl bg-sun px-3 py-2 font-mono text-[0.65rem] font-semibold text-night shadow-lg">
          LEAF / ANALYSIS
        </span>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative grid h-56 place-items-center overflow-hidden rounded-[1.5rem] bg-forest"
    >
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-8 -top-12 size-52 rounded-full bg-deep/70 blur-2xl" />
      <div className="relative grid grid-cols-3 gap-2.5">
        {[
          "#ff735c",
          "#f8f6f1",
          "#6258f5",
          "#b6edda",
          "#ff735c",
          "#f5c84c",
          "#6258f5",
          "#b6edda",
          "#f8f6f1",
        ].map((color, index) => (
          <span
            key={index}
            className={`size-12 rounded-2xl shadow-lg sm:size-14 ${
              index === 4 ? "scale-125 rotate-6 ring-4 ring-white/30" : ""
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[0.65rem] font-medium text-forest">
        WASTE / CNN
      </span>
      <span className="float-slow absolute bottom-4 right-5 rotate-[-4deg] rounded-xl bg-sun px-3 py-2 font-mono text-[0.65rem] font-semibold text-night shadow-lg">
        9 CLASSES
      </span>
      <span className="absolute bottom-4 left-4 font-mono text-[0.6rem] tracking-[0.18em] text-white/75">
        IMAGE → MODÈLE → TRI
      </span>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section
          id="top"
          className="relative isolate overflow-hidden border-b border-forest/10 bg-paper"
        >
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-48 size-[36rem] rounded-full bg-[#dfe0fb] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -left-32 bottom-[-18rem] size-[30rem] rounded-full bg-[#fbe0d8] blur-3xl"
          />
          <div className="wrap relative grid min-h-[min(760px,calc(100svh-72px))] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-7 flex items-center gap-3 text-deep">
                <span className="grid size-8 place-items-center rounded-full bg-sun font-mono text-[0.65rem] text-night">
                  KS
                </span>
                Portfolio créatif · Deep Learning & vision
              </p>
              <h1 className="display max-w-4xl text-[clamp(3.4rem,7.8vw,7.8rem)] text-forest">
                Le monde en{" "}
                <span className="relative inline-block text-fresh">
                  pixels.
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-1 h-2 w-[82%] -rotate-2 rounded-full bg-sun sm:-bottom-3 sm:h-3"
                  />
                </span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                Je transforme des images en idées, des modèles en expériences,
                et le Deep Learning en projets concrets.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="btn bg-fresh text-white shadow-[0_14px_35px_-16px_rgba(98,88,245,0.8)] hover:bg-deep"
                >
                  Explorer les projets <span aria-hidden="true">↘</span>
                </a>
                <a
                  href="#approach"
                  className="btn border border-forest/20 bg-white/60 text-forest hover:bg-white"
                >
                  Ma démarche
                </a>
              </div>
              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-forest/15 pt-5 text-sm text-ink-soft">
                <span className="font-semibold text-forest">Khalid Salhi</span>
                <span>Master · IA</span>
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-fresh" />
                  Vision par ordinateur
                </span>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative rotate-1 rounded-[2rem] bg-fresh p-3 shadow-[0_38px_100px_-48px_rgba(55,57,168,0.65)] sm:p-4">
                <div className="hero-grid relative min-h-[22rem] overflow-hidden rounded-[1.5rem] bg-forest p-5 text-white sm:min-h-[28rem] sm:p-7">
                  <div className="absolute -right-14 -top-16 size-52 rounded-full border-[1.5rem] border-sun/90" />
                  <div className="absolute -bottom-24 -left-16 size-64 rounded-full border border-cyan/40" />
                  <div className="relative flex items-center justify-between gap-3">
                    <p className="eyebrow text-cyan">Studio de vision · 001</p>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[0.65rem] font-medium text-white/80">
                      EN EXPLORATION
                    </span>
                  </div>
                  <div className="relative mt-10 grid grid-cols-2 items-center gap-3 sm:mt-12 sm:gap-4">
                    <div className="grid aspect-square grid-cols-3 gap-2 rounded-[1.4rem] bg-white/10 p-3 sm:gap-3 sm:p-4">
                      {[
                        "bg-sun",
                        "bg-cyan",
                        "bg-white/20",
                        "bg-fresh",
                        "bg-sun",
                        "bg-white/20",
                        "bg-white/20",
                        "bg-fresh",
                        "bg-cyan",
                      ].map((color, index) => (
                        <span
                          key={index}
                          className={`rounded-xl ${color} ${
                            index === 4 ? "scale-110 rotate-6" : ""
                          }`}
                        />
                      ))}
                    </div>
                    <div className="relative grid aspect-square place-items-center rounded-[1.4rem] bg-[#f8f6f1]">
                      <div className="absolute size-[72%] rounded-full border-2 border-dashed border-fresh/50" />
                      <div className="grid size-20 place-items-center rounded-[1.8rem] bg-sun text-4xl text-night shadow-xl sm:size-24 sm:text-5xl">
                        ✳
                      </div>
                      <span className="absolute bottom-3 font-mono text-[0.58rem] tracking-[0.2em] text-forest">
                        PATTERN / 02
                      </span>
                    </div>
                  </div>
                  <div className="relative mt-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="eyebrow text-sun">Du pixel au sens</p>
                      <p className="display mt-2 text-3xl sm:text-4xl">
                        Voir autrement.
                      </p>
                    </div>
                    <span className="float-slow grid size-14 shrink-0 place-items-center rounded-full bg-cyan font-mono text-xs font-bold text-forest shadow-xl sm:size-16">
                      IA
                    </span>
                  </div>
                </div>
              </div>
              <span className="absolute -bottom-5 -left-5 -z-10 size-24 rounded-full bg-sun sm:-left-8 sm:size-28" />
              <span className="absolute -right-3 top-1/4 -z-10 size-12 rounded-full border-[6px] border-cyan sm:-right-5 sm:size-16" />
            </div>
          </div>
        </section>

        <section id="approach" className="section-y">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-5 text-deep">01 — La démarche</p>
              <h2 className="display h-lg text-forest">
                Le Deep Learning, de la théorie à l’image.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  n: "A",

                  title: "Vision par ordinateur",

                  text: "Analyser le contenu visuel d’une image pour reconnaître objets, catégories ou motifs.",
                },

                {
                  n: "B",

                  title: "Réseaux CNN",

                  text: "Apprendre des caractéristiques visuelles à plusieurs niveaux, des contours aux formes.",
                },

                {
                  n: "C",

                  title: "Transfer learning",

                  text: "Réutiliser des représentations pré-entraînées et les adapter à une tâche spécialisée.",
                },

                {
                  n: "D",

                  title: "Évaluation rigoureuse",

                  text: "Comparer les modèles sur des données séparées et interpréter les métriques avec prudence.",
                },
              ].map((item) => (
                <article
                  key={item.n}
                  className="rounded-3xl border border-forest/10 bg-white p-6 sm:p-7"
                >
                  <span className="font-mono text-xs text-fresh">
                    {item.n} / MÉTHODE
                  </span>
                  <h3 className="display mt-5 text-2xl text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-y bg-[#eeedfb]">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-5 text-deep">02 — Travaux présentés</p>
                <h2 className="display h-lg max-w-3xl text-forest">
                  Des idées qui prennent forme.
                </h2>
              </div>
              <p className="max-w-md text-ink-soft">
                Chaque carte ouvre une page dédiée avec le contexte, la démarche
                et l’état actuel du projet.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.route}
                  to={project.route}
                  className={`group rounded-[2rem] border border-forest/10 ${project.accent} p-4 shadow-[0_20px_60px_-45px_rgba(23,25,47,0.45)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_32px_70px_-42px_rgba(55,57,168,0.45)] sm:rounded-[2.4rem] sm:p-6`}
                >
                  <ProjectGraphic type={project.graphic} />
                  <div className="px-2 pb-3 pt-6 sm:px-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="grid size-7 place-items-center rounded-full bg-sun font-mono text-[0.62rem] font-bold text-night">
                          {project.number}
                        </span>
                        <span className="eyebrow text-deep">
                          {project.category}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[#eeedfb] px-3 py-1 text-xs font-medium text-ink-soft">
                        {project.metric}
                      </span>
                    </div>
                    <h3 className="display mt-5 text-3xl text-forest sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                      {project.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-4">
                      <span className="text-xs font-medium text-ink-soft">
                        {project.status}
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid size-10 place-items-center rounded-full bg-fresh text-white transition group-hover:rotate-45 group-hover:bg-sun group-hover:text-night"
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-dashed border-deep/30 bg-paper/80 p-7 sm:p-9">
              <p className="eyebrow text-deep">Projets à venir</p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="display text-3xl text-forest">
                  De nouvelles applications du Deep Learning.
                </h3>
                <p className="max-w-lg text-sm text-ink-soft">
                  Cette plateforme pourra accueillir d’autres travaux au fur et
                  à mesure de leur avancement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="roadmap" className="section-y bg-night text-paper">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5 text-sun">03 — Prochaine étape</p>
              <h2 className="display h-lg max-w-4xl">
                Passer de l’image au <em className="text-sun">flux vidéo.</em>
              </h2>
              <p className="mt-6 max-w-2xl text-lg text-paper/75">
                Explorer l’analyse d’images capturées par webcam ou extraites
                d’une vidéo, puis transmettre chaque image au modèle de tri pour
                obtenir une prédiction.
              </p>
              <Link
                to="/projets/analyse-en-direct"
                className="btn mt-8 bg-sun text-night hover:bg-white"
              >
                Ouvrir l’analyse en direct <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 lg:col-span-5">
              <p className="eyebrow text-cyan">Traitement par échantillons</p>
              <ol className="mt-6 space-y-4">
                {[
                  "Capturer une image de la caméra ou de la vidéo",

                  "Envoyer cette image à l’API du modèle",

                  "Afficher la classe et le niveau de confiance",
                ].map((item, index) => (
                  <li key={item} className="flex items-start gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun font-mono text-xs font-bold text-night">
                      0{index + 1}
                    </span>
                    <span className="pt-1 text-sm text-paper/80">{item}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-mist">
                Le navigateur transmet des images à intervalles réguliers, pas
                un enregistrement continu. L’accès à la caméra est demandé
                uniquement après votre action.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-paper py-8">
        <div className="wrap flex flex-col gap-3 border-t border-forest/10 pt-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>Khalid Salhi · Travaux académiques en Deep Learning</p>
          <a href="#top" className="font-semibold text-forest hover:text-fresh">
            Retour en haut ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
