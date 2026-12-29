import { useEffect, useRef, type RefObject } from 'react'
import { poseAt, type Pose } from '../data/timeline'
import { FrameStore } from '../lib/frameStore'

type Props = {
  track: RefObject<HTMLElement | null>
  size: 'd' | 'm'
  className: string
  onPose: (pose: Pose, progress: number) => void
}

const SLANT = 0.22 // inclinación de la cortina de agua, relativa al alto

function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const iw = img.naturalWidth * scale
  const ih = img.naturalHeight * scale
  ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
}

/** Cortina de agua diagonal que descubre el siguiente cuadro de izquierda a derecha. */
function waterWipe(ctx: CanvasRenderingContext2D, next: HTMLImageElement, t: number, w: number, h: number) {
  const slant = h * SLANT
  const band = w * 0.3
  const x = -band + t * (w + slant + band * 2)
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(-1, 0)
  ctx.lineTo(x, 0)
  ctx.lineTo(x - slant, h)
  ctx.lineTo(-1, h)
  ctx.closePath()
  ctx.clip()
  cover(ctx, next, w, h)
  ctx.restore()

  ctx.save()
  ctx.transform(1, 0, -SLANT, 1, x, 0)
  const g = ctx.createLinearGradient(-band, 0, band * 0.35, 0)
  g.addColorStop(0, 'rgba(240,248,244,0)')
  g.addColorStop(0.55, 'rgba(240,248,244,.35)')
  g.addColorStop(0.74, 'rgba(255,255,255,.95)')
  g.addColorStop(1, 'rgba(240,248,244,0)')
  ctx.fillStyle = g
  ctx.fillRect(-band, 0, band * 1.35, h)
  // Hilos de agua: posiciones fijas para que el barrido no parpadee al ir y volver
  for (let i = 0; i < 26; i++) {
    const seed = Math.abs(Math.sin(i * 91.7) * 43758.5) % 1
    const lx = -band * (0.95 - seed * 0.9)
    const top = ((i * 0.37) % 1) * h * 0.8
    ctx.fillStyle = `rgba(255,255,255,${0.15 + seed * 0.4})`
    ctx.fillRect(lx, top, Math.max(1, w * 0.0016), h * (0.08 + seed * 0.3))
  }
  ctx.restore()
}

export function WashCanvas({ track, size, className, onPose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onPoseRef = useRef(onPose)
  useEffect(() => {
    onPoseRef.current = onPose
  }, [onPose])

  useEffect(() => {
    const canvas = canvasRef.current
    const section = track.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !section || !ctx) return

    let current = -1
    let raf = 0
    let dirty = true

    const target = () => {
      const r = section.getBoundingClientRect()
      return Math.min(1, Math.max(0, -r.top / (r.height - (section.firstElementChild as HTMLElement).offsetHeight)))
    }

    const draw = (pose: Pose) => {
      const { width: w, height: h } = canvas
      const img = store.nearest(pose.frame)
      if (!img) return
      cover(ctx, img, w, h)
      if (pose.next !== undefined && pose.wipe !== undefined) {
        const next = store.nearest(pose.next)
        if (next) waterWipe(ctx, next, pose.wipe, w, h)
      }
    }

    const tick = () => {
      raf = 0
      const goal = target()
      const delta = goal - current
      // Inercia corta: suaviza la rueda del mouse sin separarse del dedo
      const next = current < 0 || Math.abs(delta) < 0.0002 ? goal : current + delta * 0.22
      if (next !== current || dirty) {
        current = next
        dirty = false
        const pose = poseAt(current)
        draw(pose)
        onPoseRef.current(pose, current)
      }
      if (current !== goal) schedule()
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const redraw = () => {
      dirty = true
      schedule()
    }

    const store = new FrameStore(size, redraw)

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      const w = Math.min(canvas.clientWidth * dpr, size === 'd' ? 1920 : 1170)
      canvas.width = Math.round(w)
      canvas.height = Math.round((w * canvas.clientHeight) / canvas.clientWidth)
      ctx.imageSmoothingQuality = 'high'
      redraw()
    })
    resize.observe(canvas)
    window.addEventListener('scroll', schedule, { passive: true })
    schedule()

    return () => {
      store.stop()
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(raf)
    }
  }, [size, track])

  return <canvas ref={canvasRef} className={className} aria-hidden />
}
