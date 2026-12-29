import { useEffect, useState } from 'react'
import { Booking } from './sections/Booking'
import { Compare } from './sections/Compare'
import { Products } from './sections/Products'
import { WashScene } from './sections/WashScene'

function Logo() {
  return (
    <a href="#lavado" className="flex min-h-11 items-center gap-2.5 font-display text-xl font-bold tracking-tight">
      {/* Vaina de tamarindo */}
      <svg viewBox="0 0 32 24" className="h-6 w-8 fill-amber" aria-hidden>
        <circle cx="6.5" cy="7" r="5.5" />
        <circle cx="14" cy="13.5" r="6" />
        <circle cx="24" cy="16" r="6.5" />
      </svg>
      Tamarindo
    </a>
  )
}

/** Transparente sobre la escena, sólido en el resto de la página */
function useOverScene() {
  const [over, setOver] = useState(true)
  useEffect(() => {
    const scene = document.getElementById('lavado')
    if (!scene) return
    const io = new IntersectionObserver(([e]) => setOver(e.isIntersecting), { rootMargin: '0px 0px -95% 0px' })
    io.observe(scene)
    return () => io.disconnect()
  }, [])
  return over
}

export default function App() {
  const over = useOverScene()
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-20 flex h-16 items-center justify-between gap-6 px-gutter max-[820px]:bg-tile-950 portrait:bg-tile-950 ${over ? 'bg-linear-to-b from-tile-950 to-tile-950/0' : 'bg-tile-950'}`}>
        <Logo />
        <nav aria-label="Principal" className="flex items-center gap-7 font-medium">
          <a href="#productos" className="hidden py-2 hover:text-amber md:block">Productos</a>
          <a href="#antes-y-despues" className="hidden py-2 hover:text-amber md:block">Antes y después</a>
          <a href="#reserva" className="btn-amber min-h-11 px-4 py-2">Reservar</a>
        </nav>
      </header>
      <main>
        <WashScene />
        <Products />
        <Compare />
        <Booking />
      </main>
      <footer className="grid gap-8 px-gutter py-14 text-tile-300 sm:grid-cols-[1fr_auto_auto] sm:gap-16">
        <div>
          <Logo />
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed">
            Sitio de demostración. Tamarindo es una marca ficticia y sus precios son de ejemplo. Imágenes generadas con IA.
          </p>
        </div>
        <p className="leading-relaxed"><strong className="block text-foam">Horario</strong>Lunes a sábado<br />08:00 a 18:00</p>
        <p className="leading-relaxed"><strong className="block text-foam">Lugar</strong>Portoviejo<br />Manabí, Ecuador</p>
      </footer>
    </>
  )
}
