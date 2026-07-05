export interface FaceBox {
  x: number
  y: number
  w: number
  h: number
}

interface CVMat {
  delete: () => void
}

interface CVRect {
  x: number
  y: number
  width: number
  height: number
}

interface CV {
  onRuntimeInitialized: () => void
  matFromImageData: (data: ImageData) => CVMat
  Mat: new () => CVMat
  COLOR_RGBA2GRAY: number
  cvtColor: (src: CVMat, dst: CVMat, code: number) => void
  Size: new (w: number, h: number) => unknown
  CascadeClassifier: new () => {
    load: (path: string) => void
    detectMultiScale: (
      img: CVMat,
      faces: { size: () => number; get: (i: number) => CVRect; delete: () => void },
      scaleFactor: number,
      minNeighbors: number,
      flags: number,
      minSize: unknown,
    ) => void
  }
  RectVector: new () => { size: () => number; get: (i: number) => CVRect; delete: () => void }
}

declare global {
  interface Window {
    cv: CV
  }
}

let cvReady: Promise<void> | null = null

function loadOpenCV(): Promise<void> {
  if (cvReady) return cvReady

  cvReady = new Promise((resolve, reject) => {
    if (window.cv?.Mat) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://docs.opencv.org/4.9.0/opencv.js'
    script.async = true
    script.onload = () => {
      window.cv.onRuntimeInitialized = () => resolve()
    }
    script.onerror = () => reject(new Error('OpenCV failed to load'))
    document.head.appendChild(script)
  })

  return cvReady
}

export async function detectFaceInImage(imageSrc: string): Promise<FaceBox | null> {
  try {
    await loadOpenCV()
    const cv = window.cv

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.crossOrigin = 'anonymous'
      el.onload = () => resolve(el)
      el.onerror = reject
      el.src = imageSrc
    })

    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    ctx.drawImage(img, 0, 0)
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

    const src = cv.matFromImageData(imageData)
    const gray = new cv.Mat()
    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY)

    const classifier = new cv.CascadeClassifier()
    classifier.load('https://raw.githubusercontent.com/opencv/opencv/master/data/haarcascades/haarcascade_frontalface_default.xml')

    const faces = new cv.RectVector()
    const minSize = new cv.Size(60, 60)
    classifier.detectMultiScale(gray, faces, 1.1, 3, 0, minSize)

    let result: FaceBox | null = null
    if (faces.size() > 0) {
      const face = faces.get(0)
      const pad = 0.08
      result = {
        x: Math.max(0, ((face.x - face.width * pad) / canvas.width) * 100),
        y: Math.max(0, ((face.y - face.height * pad) / canvas.height) * 100),
        w: Math.min(100, ((face.width * (1 + pad * 2)) / canvas.width) * 100),
        h: Math.min(100, ((face.height * (1 + pad * 2)) / canvas.height) * 100),
      }
    }

    src.delete()
    gray.delete()
    faces.delete()

    return result
  } catch {
    return null
  }
}
