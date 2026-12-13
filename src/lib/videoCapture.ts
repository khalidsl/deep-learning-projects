export function captureVideoFrame(
  video: HTMLVideoElement,

  canvas: HTMLCanvasElement,

  maxDimension = 640,
): Promise<Blob> {
  if (!video.videoWidth || !video.videoHeight) {
    return Promise.reject(new Error("La vidéo n'est pas encore prête."))
  }

  const scale = Math.min(
    1,

    maxDimension / Math.max(video.videoWidth, video.videoHeight),
  )

  canvas.width = Math.round(video.videoWidth * scale)

  canvas.height = Math.round(video.videoHeight * scale)

  const context = canvas.getContext("2d")

  if (!context) {
    return Promise.reject(new Error("Impossible de lire l'image vidéo."))
  }

  context.drawImage(video, 0, 0, canvas.width, canvas.height)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error("Impossible de préparer l'image à analyser."))
      },

      "image/jpeg",

      0.82,
    )
  })
}

export function delay(milliseconds: number) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds))
}
