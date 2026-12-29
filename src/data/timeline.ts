export type ClipId =
  | 'espuma' | 'enjuague' | 'a-motor' | 'motor' | 'cierra-capo'
  | 'entra-cabina' | 'cabina' | 'sale-cabina' | 'lista'

/** Cuadros por clip. Deben coincidir con scripts/frames.mjs */
export const CLIP_FRAMES: Record<ClipId, number> = {
  espuma: 32,
  enjuague: 32,
  'a-motor': 36,
  motor: 28,
  'cierra-capo': 10,
  'entra-cabina': 12,
  cabina: 26,
  'sale-cabina': 8,
  lista: 32,
}

/** `len` se mide en pantallas de scroll. `stage` es la etapa que se narra durante el tramo. */
type Segment =
  | { kind: 'hold'; clip: ClipId; at: 'start' | 'end'; len: number; stage: number }
  | { kind: 'clip'; clip: ClipId; len: number; stage: number }
  | { kind: 'wipe'; from: ClipId; to: ClipId; len: number; stage: number }

const SEGMENTS: Segment[] = [
  { kind: 'hold', clip: 'espuma', at: 'start', len: 0.35, stage: 0 },
  { kind: 'clip', clip: 'espuma', len: 1.2, stage: 1 },
  { kind: 'hold', clip: 'espuma', at: 'end', len: 0.3, stage: 1 },
  { kind: 'clip', clip: 'enjuague', len: 1.2, stage: 2 },
  { kind: 'hold', clip: 'enjuague', at: 'end', len: 0.35, stage: 2 },
  { kind: 'clip', clip: 'a-motor', len: 0.9, stage: 3 },
  { kind: 'clip', clip: 'motor', len: 1.1, stage: 3 },
  { kind: 'hold', clip: 'motor', at: 'end', len: 0.3, stage: 3 },
  { kind: 'clip', clip: 'cierra-capo', len: 0.3, stage: 4 },
  { kind: 'wipe', from: 'cierra-capo', to: 'entra-cabina', len: 0.3, stage: 4 },
  { kind: 'clip', clip: 'entra-cabina', len: 0.4, stage: 4 },
  { kind: 'clip', clip: 'cabina', len: 1.1, stage: 4 },
  { kind: 'hold', clip: 'cabina', at: 'end', len: 0.3, stage: 4 },
  { kind: 'clip', clip: 'sale-cabina', len: 0.3, stage: 5 },
  { kind: 'wipe', from: 'sale-cabina', to: 'lista', len: 0.3, stage: 5 },
  { kind: 'clip', clip: 'lista', len: 1, stage: 5 },
  { kind: 'hold', clip: 'lista', at: 'end', len: 0.5, stage: 5 },
]

export const TOTAL_LEN = SEGMENTS.reduce((sum, s) => sum + s.len, 0)

const OFFSETS = {} as Record<ClipId, number>
export const FRAME_PATHS: string[] = []
for (const [clip, count] of Object.entries(CLIP_FRAMES) as [ClipId, number][]) {
  OFFSETS[clip] = FRAME_PATHS.length
  for (let i = 1; i <= count; i++) FRAME_PATHS.push(`${clip}/${String(i).padStart(2, '0')}.webp`)
}
const first = (c: ClipId) => OFFSETS[c]
const last = (c: ClipId) => OFFSETS[c] + CLIP_FRAMES[c] - 1

export type Pose = {
  frame: number
  /** Segundo cuadro que entra detrás de la cortina de agua */
  next?: number
  wipe?: number
  stage: number
  /** Etapas ya terminadas: alimenta el ticket */
  done: number
}

export function poseAt(progress: number): Pose {
  let pos = Math.min(1, Math.max(0, progress)) * TOTAL_LEN
  for (const [i, s] of SEGMENTS.entries()) {
    if (pos > s.len && i < SEGMENTS.length - 1) {
      pos -= s.len
      continue
    }
    const t = Math.min(1, pos / s.len)
    const done = s.kind === 'hold' ? s.stage : s.stage - 1
    if (s.kind === 'hold') return { frame: s.at === 'start' ? first(s.clip) : last(s.clip), stage: s.stage, done }
    if (s.kind === 'wipe') return { frame: last(s.from), next: first(s.to), wipe: t, stage: s.stage, done }
    return { frame: Math.round(first(s.clip) + t * (CLIP_FRAMES[s.clip] - 1)), stage: s.stage, done }
  }
  return { frame: last('lista'), stage: 5, done: 5 }
}

/** Progreso (0..1) donde cada etapa queda en reposo: lo usa la barra para saltar */
export const STAGE_STOPS: number[] = (() => {
  const stops: number[] = []
  let acc = 0
  for (const s of SEGMENTS) {
    if (s.kind === 'hold') stops[s.stage] = (acc + s.len * (s.stage === 0 ? 0 : 0.5)) / TOTAL_LEN
    acc += s.len
  }
  return stops
})()
