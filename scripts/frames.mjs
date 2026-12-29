// Convierte los clips de media-src/ en secuencias WebP para el scroll.
// Uso: npm run frames   (requiere ffmpeg en el PATH)
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'media-src'
const OUT = 'public/frames'

// [carpeta, clip, inicio (s), fin (s), cuadros]: los conteos deben coincidir con src/data/timeline.ts
const CLIPS = [
  ['espuma', '1-espuma.mp4', 0, 7.9, 32],
  ['enjuague', '2-enjuague.mp4', 0, 7.9, 32],
  ['a-motor', '3-a-motor.mp4', 0, 7.9, 36],
  ['motor', '4-motor.mp4', 0, 7.9, 28],
  ['cierra-capo', '5-a-cabina.mp4', 0.6, 2.6, 10],
  ['entra-cabina', '5-a-cabina.mp4', 5.65, 7.8, 12],
  ['cabina', '6-cabina.mp4', 0.3, 6.2, 26],
  ['sale-cabina', '7-salida.mp4', 0, 1.35, 8],
  ['lista', '7-salida.mp4', 2.6, 7.9, 32],
]

const SIZES = {
  d: { vf: 'scale=1280:720', q: 42 },
  m: { vf: 'crop=936:720,scale=780:600', q: 38 },
}

const STILLS = ['lodo', 'limpia', 'motor-sucio', 'motor-limpio', 'cabina-sucia', 'cabina-limpia', 'productos', 'noche']

const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' })

rmSync(OUT, { recursive: true, force: true })
const bytes = { d: 0, m: 0 }
for (const [size, { vf, q }] of Object.entries(SIZES)) {
  for (const [name, file, from, to, count] of CLIPS) {
    const dir = join(OUT, size, name)
    mkdirSync(dir, { recursive: true })
    const fps = (count / (to - from)).toFixed(4)
    ff(['-ss', String(from), '-i', join(SRC, file), '-vf', `fps=${fps},tpad=stop_mode=clone:stop=4,${vf}`,
      '-frames:v', String(count), '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', join(dir, '%02d.webp')])
    const files = readdirSync(dir)
    if (files.length !== count) throw new Error(`${dir}: ${files.length} cuadros, se esperaban ${count}`)
    bytes[size] += files.reduce((s, f) => s + statSync(join(dir, f)).size, 0)
  }
}

mkdirSync('public/img', { recursive: true })
for (const s of STILLS) {
  for (const w of [900, 1800]) {
    ff(['-i', join(SRC, `k-${s}.jpg`), '-vf', `scale=${w}:-2`, '-c:v', 'libwebp', '-quality', '74', `public/img/${s}-${w}.webp`])
  }
}
ff(['-i', join(SRC, 'k-limpia.jpg'), '-vf', 'scale=1200:-2,crop=1200:630', '-q:v', '4', 'public/og.jpg'])
console.log('MB escritorio', (bytes.d / 1e6).toFixed(1), '| MB movil', (bytes.m / 1e6).toFixed(1))
