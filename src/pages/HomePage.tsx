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

    accent: "bg-[#e9ebf8]",

    graphic: "waste",
  },

  {
    number: "02",

    category: "Vision par ordinateur · Transfer learning",

    title: "Maladies des plantes",

    description:
      "Étude comparative de modèles entraînés sur PlantVillage pour reconnaître des maladies sur des feuilles.",

    route: "/projets/plantvillage",

    status: "Projet évalué · intégration du modèle à venir",

    metric: "38 classes",

    accent: "bg-[#efebff]",

    graphic: "plant",
  },
]

function ProjectGraphic({ type }: { type: string }) {
  if (type === "plant") {
    return (
      <div
        aria-hidden="true"
        className="relative grid h-48 place-items-center overflow-hidden rounded-2xl bg-[#e4e8f7]"
      >
        <div className="absolute left-1/2 top-1/2 h-36 w-1 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full bg-[#477a57]" />
        <div className="absolute left-[27%] top-[29%] h-16 w-24 -rotate-12 rounded-[100%_0_100%_0] bg-[#72a77a]" />
        <div className="absolute bottom-[26%] right-[22%] h-16 w-24 rotate-[78deg] rounded-[100%_0_100%_0] bg-[#89b486]" />
        <span className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 font-mono text-[0.65rem] text-forest">
          ViT · 224 × 224
        </span>
        <span className="absolute bottom-4 left-4 rounded-full bg-forest px-3 py-1 font-mono text-[0.65rem] text-white">
          IMAGE → CLASSE
        </span>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative grid h-48 place-items-center overflow-hidden rounded-2xl bg-[#e8eaf5]"
    >
      <div className="grid grid-cols-3 gap-2">
        {["#f5c84c", "#9eb6a1", "#d2dad0", "#507b60", "#f4f1e7", "#b6c8ba"].map(
          (color, index) => (
            <span
              key={index}
              className="size-12 rounded-xl shadow-sm"
              style={{ backgroundColor: color }}
            />
          ),
        )}
      </div>
      <span className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 font-mono text-[0.65rem] text-forest">
        CNN · 9 CLASSES
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-forest px-3 py-1 font-mono text-[0.65rem] text-white">
        PHOTO → TRI
      </span>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-forest/10">
          <div
            aria-hidden="true"
            className="absolute -right-48 -top-52 size-[38rem] rounded-full bg-[#e4e8f7] blur-3xl"
          />
          <div className="wrap relative grid min-h-[min(760px,calc(100svh-72px))] items-center gap-16 py-20 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-7 flex items-center gap-3 text-deep">
                <span className="h-px w-9 bg-fresh" />
                Projet académique de Master · Intelligence artificielle
              </p>
              <h1 className="display max-w-4xl text-[clamp(3.2rem,7.2vw,7.2rem)] text-forest">
                Apprendre aux modèles à <em className="text-fresh">voir.</em>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                Une présentation de mes travaux en Deep Learning et vision par
                ordinateur : comprendre les images, entraîner des modèles et
                explorer leurs usages concrets.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="btn bg-forest text-white hover:bg-deep"
                >
                  Découvrir les projets <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#approach"
                  className="btn border border-forest/20 text-forest hover:bg-white"
                >
                  L’approche scientifique
                </a>
              </div>
              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-forest/15 pt-5 text-sm text-ink-soft">
                <span className="font-semibold text-forest">Khalid Salhi</span>
                <span>Travaux de Master</span>
                <span>Deep Learning · Vision</span>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="rounded-[2rem] border border-forest/10 bg-white p-5 shadow-[0_32px_100px_-52px_rgba(30,36,66,0.22)] sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-deep">Pipeline de vision</p>
                  <span className="rounded-full bg-[#e5e8fb] px-3 py-1 text-xs font-semibold text-forest">
                    Apprentissage supervisé
                  </span>
                </div>
                <div className="mt-7 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                  {[
                    ["01", "Image"],

                    ["02", "Réseau"],

                    ["03", "Classe"],
                  ].map(([step, title], index) => (
                    <div key={step} className="contents">
                      <div className="rounded-2xl bg-paper p-3 text-center sm:p-4">
                        <span className="font-mono text-xs text-fresh">
                          {step}
                        </span>
                        <p className="mt-2 text-xs font-semibold text-forest sm:text-sm">
                          {title}
                        </p>
                      </div>
                      {index < 2 && (
                        <span
                          aria-hidden="true"
                          className="font-mono text-sm text-fresh"
                        >
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-forest p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-sun">
                      De la donnée au modèle
                    </span>
                    <span className="size-2 rounded-full bg-sun" />
                  </div>
                  <div className="mt-5 grid grid-cols-8 gap-1.5">
                    {Array.from({ length: 32 }, (_, index) => (
                      <span
                        key={index}
                        className={`aspect-square rounded-sm ${
                          [1, 2, 6, 9, 10, 13, 17, 18, 21, 25, 26, 30].includes(
                            index,
                          )
                            ? "bg-sun"
                            : "bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-paper/70">
                    Classification d’images · apprentissage et évaluation
                  </p>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-ink-soft">
                  Les résultats sont présentés avec leur jeu de test et leurs
                  limites, sans les confondre avec une garantie en conditions
                  réelles.
                </p>
              </div>
              <span className="absolute -bottom-5 -left-5 -z-10 size-28 rounded-full border border-fresh/30" />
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

        <section id="projects" className="section-y bg-[#eaecf7]">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-5 text-deep">02 — Travaux présentés</p>
                <h2 className="display h-lg max-w-3xl text-forest">
                  Des projets, des données, des modèles.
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
                  className={`group rounded-[2rem] border border-forest/10 ${project.accent} p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6`}
                >
                  <ProjectGraphic type={project.graphic} />
                  <div className="px-2 pb-3 pt-6 sm:px-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="eyebrow text-deep">
                        {project.number} — {project.category}
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 text-xs text-ink-soft">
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
                        className="grid size-10 place-items-center rounded-full bg-forest text-white transition group-hover:bg-fresh"
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-dashed border-forest/25 bg-white/50 p-7 sm:p-9">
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
