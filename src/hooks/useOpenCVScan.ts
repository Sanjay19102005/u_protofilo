import { useState, useEffect } from 'react'
import { detectFaceInImage, type FaceBox } from '../lib/openCvFace'
import { PROFILE_IMAGE } from '../constants/profile'

const FALLBACK_BOX: FaceBox = { x: 22, y: 6, w: 56, h: 62 }

export function useOpenCVScan(enabled: boolean) {
  const [faceBox, setFaceBox] = useState<FaceBox | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'detected' | 'fallback'>('idle')

  useEffect(() => {
    if (!enabled) return

    let cancelled = false
    setStatus('loading')

    detectFaceInImage(PROFILE_IMAGE).then((box) => {
      if (cancelled) return
      if (box) {
        setFaceBox(box)
        setStatus('detected')
      } else {
        setFaceBox(FALLBACK_BOX)
        setStatus('fallback')
      }
    })

    return () => { cancelled = true }
  }, [enabled])

  return { faceBox, status, isScanning: status === 'loading' }
}
