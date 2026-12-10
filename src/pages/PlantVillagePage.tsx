import { Link } from "react-router-dom"

import SiteHeader from "../components/SiteHeader"

const metrics = [
  { value: "97,72 %", label: "Accuracy sur le test PlantVillage" },

  { value: "96,77 %", label: "F1 macro sur le test PlantVillage" },

  { value: "38", label: "Classes de maladies et de plantes" },
]

export default function PlantVillagePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="bg-forest py-20 text-paper sm:py-28">
          <div className="wrap">
            <Link
              to="/#projects"
              className="eyebrow text-paper/65 transition hover:text-sun"
            >
              ← Tous les projets
            </Link>
            <p className="eyebrow mt-12 text-sun">
              Projet 02 · Classification d’images
            </p>
            <h1 className="display mt-5 max-w-5xl text-[clamp(3rem,7vw,6.6rem)]">
              Reconnaître les maladies des plantes.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-paper/75 sm:text-xl">
              Un travail de transfer learning avec ViT-B/16 sur PlantVillage,
              pour classer les feuilles parmi 38 catégories et comparer les
              résultats sur le jeu de test.
            </p>
          </div>
        </section>

        <section className="section-y">
          <div className="wrap">
            <div className="grid gap-4 sm:grid-cols-3">
              {metrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-3xl border border-forest/10 bg-white p-7"
                >
                  <p className="display text-4xl text-forest sm:text-5xl">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-sm text-ink-soft">{metric.label}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-5 text-deep">Méthode</p>
                <h2 className="display text-4xl text-forest sm:text-5xl">
                  Un modèle pré-entraîné, adapté à 38 classes.
                </h2>
                <p className="mt-5 max-w-3xl leading-relaxed text-ink-soft">
                  Le notebook compare plusieurs architectures et retient
                  ViT-B/16 avec des poids ImageNet. Les résultats rapportés
                  proviennent d’un jeu de test séparé ; ils ne garantissent pas
                  les mêmes performances sur des photos prises en conditions
                  agricoles réelles.
                </p>
              </div>
              <aside className="rounded-3xl bg-[#eaecf7] p-7 lg:col-span-5">
                <p className="eyebrow text-deep">État de l’intégration</p>
                <h3 className="display mt-4 text-3xl text-forest">
                  Modèle évalué, API en préparation.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  Le checkpoint des poids doit être exporté depuis Kaggle avant
                  de pouvoir activer une prédiction sur le site. Cette page
                  présente le projet sans simuler une inférence qui n’est pas
                  encore connectée.
                </p>
                <span className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold text-forest">
                  Inférence PlantVillage non disponible pour le moment
                </span>
              </aside>
            </div>

            <div className="mt-14 rounded-3xl border border-forest/10 bg-white p-7 sm:p-10">
              <p className="eyebrow text-deep">Parcours d’une prédiction</p>
              <div className="mt-7 grid gap-4 md:grid-cols-4">
                {[
                  ["01", "Photo de feuille", "Image RGB en entrée"],

                  ["02", "Prétraitement", "224 × 224 · normalisation ImageNet"],

                  [
                    "03",
                    "ViT-B/16",
                    "Extraction et comparaison des caractéristiques",
                  ],

                  [
                    "04",
                    "Classe prédite",
                    "Une catégorie parmi les 38 classes",
                  ],
                ].map(([number, title, description]) => (
                  <div key={number} className="rounded-2xl bg-paper p-5">
                    <span className="font-mono text-xs text-fresh">
                      {number}
                    </span>
                    <h3 className="mt-3 font-semibold text-forest">{title}</h3>
                    <p className="mt-2 text-sm text-ink-soft">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-forest/10 py-8">
        <div className="wrap flex flex-wrap justify-between gap-4 text-sm text-ink-soft">
          <span>Khalid Salhi · Projet académique</span>
          <Link to="/" className="font-semibold text-forest hover:text-fresh">
            Retour à l’accueil
          </Link>
        </div>
      </footer>
    </div>
  )
}
