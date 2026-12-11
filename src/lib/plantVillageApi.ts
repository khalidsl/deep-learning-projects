export type PlantPredictionEntry = {
  classe: string
  probabilite: number
}

export type PlantPrediction = {
  classe: string
  confiance: number
  top3: PlantPredictionEntry[]
}

const API_URL = (import.meta.env.VITE_PLANTVILLAGE_API_URL ?? "").replace(
  /\/$/,
)

function isPlantPrediction(value: unknown): value is PlantPrediction {
  if (!value || typeof value !== "object") return false

  const result = value as Record<string, unknown>
  return (
    typeof result.classe === "string" &&
    typeof result.confiance === "number" &&
    Array.isArray(result.top3) &&
    result.top3.every(
      (item: unknown) =>
        !!item &&
        typeof item === "object" &&
        typeof (item as Record<string, unknown>).classe === "string" &&
        typeof (item as Record<string, unknown>).probabilite === "number",
    )
  )
}

export async function predictPlant(
  image: Blob,
  filename = "leaf.jpg",
): Promise<PlantPrediction> {
  if (!API_URL) {
    throw new Error(
      "L’API PlantVillage n’est pas encore configurée sur le site.",
    )
  }

  const formData = new FormData()
  formData.append("file", image, filename)

  const response = await fetch(`${API_URL}/predict`, {
    method: "POST",
    body: formData,
  })

  const body: unknown = await response.json()
  if (!response.ok) {
    const detail =
      body &&
      typeof body === "object" &&
      typeof (body as Record<string, unknown>).detail === "string"
        ? (body as Record<string, string>).detail
        : "La prédiction PlantVillage a échoué."
    throw new Error(detail)
  }

  if (!isPlantPrediction(body)) {
    throw new Error("La réponse de l’API PlantVillage est invalide.")
  }

  return body
}
