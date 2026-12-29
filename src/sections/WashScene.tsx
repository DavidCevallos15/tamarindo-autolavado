import { ArrowDown, Check } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { WashCanvas } from '../components/WashCanvas'
import { asset, SERVICES, STAGES } from '../data/content'
import { STAGE_STOPS, TOTAL_LEN, type Pose } from '../data/timeline'
import { REDUCED, STACKED, useMedia } from '../lib/hooks'

export function WashScene() {
  return useMedia(REDUCED) ? <WashStatic /> : <WashScroll />
}

function WashScroll() {
  const track = useRef<HTMLElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const stacked = useMedia(STACKED)
  const [stage, setStage] = useState(0)
  const [done, setDone] = useState(0)

  const onPose = useCallback((pose: Pose, progress: number) => {
    setStage(pose.stage)
    setDone(pose.done)
    // El riel avanza por etapas parejas aunque cada una dure distinto en scroll
    let i = 0
    while (i < STAGE_STOPS.length - 2 && progress > STAGE_STOPS[i + 1]) i++
    const local = (progress - STAGE_STOPS[i]) / (STAGE_STOPS[i + 1] - STAGE_STOPS[i])
    const filled = (i + Math.min(1, Math.max(0, local))) / (STAGE_STOPS.length - 1)
    bar.current?.style.setProperty('transform', `scaleX(${filled})`)
  }, [])

  const jump = (index: number) => {
    const el = track.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + STAGE_STOPS[index] * (el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight) })
  }

  return (
    <section ref={track} id="lavado" aria-label="Así lavamos" style={{ height: `calc(var(--h) * ${TOTAL_LEN * 0.85 + 1})` }}>
      <div className="sticky top-0 flex h-(--h) flex-col overflow-clip portrait:pt-16 max-[820px]:pt-16">
        <WashCanvas
          key={stacked ? 'm' : 'd'}
          track={track}
          size={stacked ? 'm' : 'd'}
          onPose={onPose}
          className={stacked ? 'aspect-[13/10] max-h-[calc(var(--h)*.42)] w-full shrink-0 [[data-bajo]_&]:max-h-[calc(var(--h)*.34)]' : 'absolute inset-0 size-full'}
        />
        {!stacked && (
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_85%_at_0%_10%,rgb(8_23_15/.92),rgb(8_23_15/.55)_50%,transparent_78%),linear-gradient(to_top,rgb(8_23_15/.85),transparent_28%)]" />
        )}

        <div className={stacked ? 'relative mx-gutter mt-6 flex-1 [[data-bajo]_&]:mt-4' : 'absolute left-gutter top-[calc(var(--h)*.15)] h-[calc(var(--h)*.45)] w-[min(31vw,28rem)]'}>
          {STAGES.map((s, i) => {
            const Heading = i === 0 ? 'h1' : 'h2'
            const active = i === stage
            return (
              <div
                key={s.short}
                className="caption absolute inset-x-0 top-0"
                style={{
                  opacity: active ? 1 : 0,
                  transform: `translateY(${active ? 0 : i < stage ? -18 : 18}px)`,
                  visibility: active ? 'visible' : 'hidden',
                }}
              >
                <Heading className="text-[clamp(2rem,4.1vw,4rem)]">{s.title}</Heading>
                <p className="mt-4 max-w-[38ch] text-[1.0625rem] leading-relaxed text-foam/85 [[data-bajo]_&]:mt-3 [[data-bajo]_&]:text-base [[data-bajo]_&]:leading-snug">{s.text}</p>
                {i === 0 && (
                  <p className="mt-6 flex items-center gap-2 font-medium text-amber [[data-bajo]_&]:mt-3">
                    <ArrowDown className="size-5" aria-hidden /> Baja para lavarla
                  </p>
                )}
                {i === STAGES.length - 1 && (
                  <a href="#reserva" className="btn-amber mt-6 [[data-bajo]_&]:mt-3">Armar mi lavado</a>
                )}
              </div>
            )
          })}
        </div>

        <RunningTicket done={done} stacked={stacked} />

        <nav aria-label="Etapas del lavado" className={stacked ? 'mx-gutter mb-5 mt-4' : 'absolute inset-x-gutter bottom-7'}>
          <div className="relative mx-auto max-w-3xl">
            <span aria-hidden className="absolute inset-x-[8.333%] top-[5px] h-0.5 bg-foam/25" />
            <span aria-hidden className="absolute inset-x-[8.333%] top-[5px] h-0.5">
              <span ref={bar} className="block h-full origin-left bg-amber" style={{ transform: 'scaleX(0)' }} />
            </span>
            <ol className="relative grid grid-cols-6">
              {STAGES.map((s, i) => (
                <li key={s.short}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={i === stage ? 'step' : undefined}
                    className="group flex min-h-11 w-full flex-col items-center gap-2 text-xs text-foam/70 aria-[current]:text-foam sm:text-sm"
                  >
                    <span className={`size-3 rounded-full transition-colors ${i <= stage ? 'bg-amber' : 'bg-tile-300 group-hover:bg-foam'}`} />
                    {s.short}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </div>
    </section>
  )
}

/** El ticket se va llenando con lo que ya se le hizo a la camioneta. */
function RunningTicket({ done, stacked }: { done: number; stacked: boolean }) {
  const count = Math.min(done, SERVICES.length)
  const total = SERVICES.slice(0, count).reduce((sum, s) => sum + s.price.camioneta, 0)
  if (stacked) {
    return (
      <p className="mx-gutter flex items-baseline justify-between border-t border-foam/20 pt-3 text-sm text-foam/80">
        <span>{count === 0 ? 'Camioneta en turno' : `${count} de ${SERVICES.length} servicios hechos`}</span>
        <span className="font-display text-2xl font-bold tabular-nums text-foam">${total}</span>
      </p>
    )
  }
  return (
    <aside aria-label="Ticket del lavado" className="ticket absolute bottom-28 right-gutter w-56 px-4 pb-5 pt-3 text-sm">
      {/* Cada servicio terminado imprime su línea */}
      <ul>
        {SERVICES.map((s, i) => {
          const printed = i < count
          return (
            <li key={s.id} aria-hidden={!printed} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${printed ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}>
              <span className="flex items-center justify-between overflow-hidden">
                <span className="flex items-center gap-1.5 py-1"><Check aria-hidden className="size-4 text-amber-deep" />{s.name}</span>
                <span className="tabular-nums">${s.price.camioneta}</span>
              </span>
            </li>
          )
        })}
      </ul>
      <p className="flex items-baseline justify-between">
        <span className="font-semibold">{count === 0 ? 'En turno' : 'Total'}</span>
        <span className="font-display text-2xl font-bold tabular-nums">${total}</span>
      </p>
    </aside>
  )
}

function WashStatic() {
  const shots = ['lodo', null, 'limpia', 'motor-limpio', 'cabina-limpia', 'noche']
  return (
    <section id="lavado" className="grid gap-14 px-gutter pb-16 pt-24">
      {STAGES.map((s, i) => {
        const Heading = i === 0 ? 'h1' : 'h2'
        return (
          <div key={s.short} className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <Heading className="text-[clamp(2rem,4.5vw,4rem)]">{s.title}</Heading>
              <p className="mt-4 max-w-[44ch] leading-relaxed text-foam/85">{s.text}</p>
            </div>
            {shots[i] && <img src={asset(`img/${shots[i]}-900.webp`)} alt="" width={900} height={506} className="w-full" />}
          </div>
        )
      })}
    </section>
  )
}
