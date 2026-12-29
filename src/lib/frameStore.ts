import { asset } from '../data/content'
import { FRAME_PATHS } from '../data/timeline'

const PARALLEL = 8

/** Carga progresiva: primero uno de cada 8 cuadros, luego rellena. Mientras tanto se dibuja el más cercano. */
export class FrameStore {
  private images: (HTMLImageElement | undefined)[] = new Array(FRAME_PATHS.length)
  private queue: number[]
  private stopped = false
  private size: 'd' | 'm'
  private onLoad: (index: number) => void

  constructor(size: 'd' | 'm', onLoad: (index: number) => void) {
    this.size = size
    this.onLoad = onLoad
    const seen = new Set<number>()
    for (const step of [8, 4, 2, 1]) {
      for (let i = 0; i < FRAME_PATHS.length; i += step) seen.add(i)
    }
    this.queue = [...seen]
    for (let i = 0; i < PARALLEL; i++) this.pump()
  }

  private pump() {
    const index = this.queue.shift()
    if (index === undefined || this.stopped) return
    const img = new Image()
    img.decoding = 'async'
    img.src = asset(`frames/${this.size}/${FRAME_PATHS[index]}`)
    img
      .decode()
      .then(() => {
        if (this.stopped) return
        this.images[index] = img
        this.onLoad(index)
      })
      .catch(() => undefined)
      .finally(() => this.pump())
  }

  nearest(index: number): HTMLImageElement | undefined {
    for (let d = 0; d < this.images.length; d++) {
      const hit = this.images[index - d] ?? this.images[index + d]
      if (hit) return hit
    }
    return undefined
  }

  stop() {
    this.stopped = true
    this.queue = []
  }
}
