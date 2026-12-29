import { Check, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { SERVICES, VEHICLES, type ServiceId, type VehicleId } from '../data/content'

const HOURS = ['08:00', '09:30', '11:00', '13:00', '14:30', '16:00']

/** Próximos seis días de atención (domingo cerrado) */
function nextDays(): { id: string; week: string; day: string; long: string }[] {
  const out = []
  const d = new Date()
  while (out.length < 6) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 0) continue
    out.push({
      id: d.toDateString(),
      week: d.toLocaleDateString('es-EC', { weekday: 'short' }).replace('.', ''),
      day: String(d.getDate()),
      long: d.toLocaleDateString('es-EC', { weekday: 'long', day: 'numeric', month: 'long' }),
    })
  }
  return out
}

const choice =
  'grid min-h-12 cursor-pointer place-items-center rounded-lg border border-tile-600 px-1 font-medium transition-colors hover:border-tile-300 has-checked:border-amber has-checked:bg-amber has-checked:text-tile-950 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-amber'

export function Booking() {
  const [days] = useState(nextDays)
  const [vehicle, setVehicle] = useState<VehicleId>('camioneta')
  const [picked, setPicked] = useState<ServiceId[]>(['espuma', 'brillo'])
  const [day, setDay] = useState(days[0].id)
  const [hour, setHour] = useState(HOURS[1])

  const chosen = SERVICES.filter((s) => picked.includes(s.id))
  const total = chosen.reduce((sum, s) => sum + s.price[vehicle], 0)
  const vehicleName = VEHICLES.find((v) => v.id === vehicle)?.name ?? ''
  const dayName = days.find((d) => d.id === day)?.long ?? ''

  const message = [
    'Hola Tamarindo, quiero reservar un lavado:',
    `Vehículo: ${vehicleName}`,
    ...chosen.map((s) => `- ${s.name} ($${s.price[vehicle]})`),
    `Total: $${total}`,
    `Día: ${dayName}, ${hour}`,
  ].join('\n')

  const toggle = (id: ServiceId) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))

  return (
    <section id="reserva" className="bg-tile-900 px-gutter py-20 md:py-28">
      <h2 className="max-w-[14ch] text-[clamp(2.25rem,5.5vw,5rem)]">Arma tu lavado.</h2>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <form className="grid gap-10" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend className="mb-3 text-lg font-semibold">¿Qué traes?</legend>
            <div className="grid grid-cols-3 gap-2 sm:max-w-md">
              {VEHICLES.map((v) => (
                <label key={v.id} className={choice}>
                  <input type="radio" name="vehiculo" className="sr-only" checked={vehicle === v.id} onChange={() => setVehicle(v.id)} />
                  {v.name}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-lg font-semibold">¿Qué le hacemos?</legend>
            {SERVICES.map((s) => (
              <label key={s.id} className="group flex cursor-pointer items-center gap-4 border-b border-tile-600/60 py-4 has-focus-visible:outline-3 has-focus-visible:outline-amber">
                <input type="checkbox" className="peer sr-only" checked={picked.includes(s.id)} onChange={() => toggle(s.id)} />
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md border-2 border-tile-300 text-transparent transition-colors peer-checked:border-amber peer-checked:bg-amber peer-checked:text-tile-950">
                  <Check className="size-5" strokeWidth={3} />
                </span>
                <span className="flex-1">
                  <span className="block text-lg font-medium">{s.name}</span>
                  <span className="text-tile-300">{s.detail}</span>
                </span>
                <span className="font-display text-2xl font-bold tabular-nums">${s.price[vehicle]}</span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-lg font-semibold">¿Qué día?</legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {days.map((d) => (
                <label key={d.id} className={`${choice} py-2`}>
                  <input type="radio" name="dia" className="sr-only" checked={day === d.id} onChange={() => setDay(d.id)} aria-label={d.long} />
                  <span className="text-sm">{d.week}</span>
                  <span className="font-display text-2xl font-bold leading-none tabular-nums">{d.day}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-lg font-semibold">¿A qué hora?</legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {HOURS.map((h) => (
                <label key={h} className={`${choice} tabular-nums`}>
                  <input type="radio" name="hora" className="sr-only" checked={hour === h} onChange={() => setHour(h)} />
                  {h}
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <div className="lg:sticky lg:top-24">
          <div className="ticket px-6 pb-9 pt-6" aria-live="polite">
            <p className="font-display text-2xl font-bold">{vehicleName}</p>
            <p className="text-tile-600 first-letter:uppercase">{dayName}, {hour}</p>
            <ul className="my-5 min-h-24 space-y-2 border-y border-dashed border-tile-600/40 py-4">
              {chosen.length === 0 && <li className="text-tile-600">Escoge al menos un servicio.</li>}
              {chosen.map((s) => (
                <li key={s.id} className="flex justify-between"><span>{s.name}</span><span className="tabular-nums">${s.price[vehicle]}</span></li>
              ))}
            </ul>
            <p className="flex items-baseline justify-between"><span className="font-semibold">Total</span><span className="font-display text-5xl font-bold tabular-nums">${total}</span></p>
          </div>
          {chosen.length > 0 ? (
            <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="btn-amber mt-5 w-full">
              <MessageCircle className="size-5" aria-hidden /> Reservar por WhatsApp
            </a>
          ) : (
            <button type="button" disabled className="btn-amber mt-5 w-full cursor-not-allowed opacity-50">Reservar por WhatsApp</button>
          )}
          <p className="mt-3 text-sm text-tile-300">Se abre WhatsApp con el pedido escrito. Pagas cuando recoges el carro.</p>
        </div>
      </div>
    </section>
  )
}
