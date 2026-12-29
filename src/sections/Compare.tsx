import { MoveHorizontal } from 'lucide-react'
import { useState } from 'react'
import { asset, COMPARISONS } from '../data/content'

const srcSet = (name: string) => `${asset(`img/${name}-900.webp`)} 900w, ${asset(`img/${name}-1800.webp`)} 1800w`

export function Compare() {
  const [active, setActive] = useState(0)
  const [cut, setCut] = useState(50)
  const item = COMPARISONS[active]

  return (
    <section id="antes-y-despues" className="px-gutter py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[14ch] text-[clamp(2.25rem,5.5vw,5rem)]">Pásale la mano.</h2>
        <div role="group" aria-label="Qué parte comparar" className="flex gap-1 rounded-lg bg-tile-800 p-1">
          {COMPARISONS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i)
                setCut(50)
              }}
              className="min-h-11 rounded-md px-4 font-medium text-foam/80 transition-colors hover:text-foam aria-pressed:bg-foam aria-pressed:text-tile-900"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-8 aspect-[4/3] select-none overflow-hidden rounded-lg bg-tile-900 has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-amber md:aspect-video">
        <img key={item.after} src={asset(`img/${item.after}-1800.webp`)} srcSet={srcSet(item.after)} sizes="92vw" loading="lazy" alt={`Después: ${item.alt}, limpio`} className="absolute inset-0 size-full object-cover" />
        <img
          key={item.before}
          src={asset(`img/${item.before}-1800.webp`)}
          srcSet={srcSet(item.before)}
          sizes="92vw"
          loading="lazy"
          alt={`Antes: ${item.alt}, con lodo y polvo`}
          className="absolute inset-0 size-full object-cover"
          style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }}
        />
        <span className="absolute bottom-4 left-4 rounded bg-tile-950/80 px-3 py-1.5 text-sm font-medium transition-opacity" style={{ opacity: cut > 18 ? 1 : 0 }}>Antes</span>
        <span className="absolute bottom-4 right-4 rounded bg-foam px-3 py-1.5 text-sm font-medium text-tile-900 transition-opacity" style={{ opacity: cut < 82 ? 1 : 0 }}>Después</span>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-foam" style={{ left: `${cut}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-foam text-tile-900">
            <MoveHorizontal className="size-5" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={cut}
          onChange={(e) => setCut(Number(e.target.value))}
          aria-label={`Comparar antes y después: ${item.name}`}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
    </section>
  )
}
