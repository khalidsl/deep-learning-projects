export type PredictionEntry = {
  classe: string

  probabilite: number
}

export type WastePrediction = {
  classe: string

  confiance: number

  top3: PredictionEntry[]
}

const API_URL = (import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000")

  .replace(/\/$/, "")

function isPrediction(value: unknown): value is WastePrediction {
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

export async function predictWaste(
  image: Blob,

  filename = "image.jpg",
): Promise<WastePrediction> {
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
        : "La prédiction a échoué."

    throw new Error(detail)
  }

  if (!isPrediction(body)) {
    throw new Error("La réponse de l’API est invalide.")
  }

  return body
}
