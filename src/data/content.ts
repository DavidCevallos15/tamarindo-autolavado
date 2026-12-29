export type ServiceId = 'espuma' | 'brillo' | 'motor' | 'cabina'
export type VehicleId = 'auto' | 'suv' | 'camioneta'

export const VEHICLES: { id: VehicleId; name: string }[] = [
  { id: 'auto', name: 'Auto' },
  { id: 'suv', name: 'SUV' },
  { id: 'camioneta', name: 'Camioneta' },
]

/** Precios de ejemplo en USD */
export const SERVICES: { id: ServiceId; name: string; detail: string; price: Record<VehicleId, number> }[] = [
  { id: 'espuma', name: 'Lavado con espuma', detail: 'Carrocería, aros y bajos', price: { auto: 6, suv: 7, camioneta: 8 } },
  { id: 'brillo', name: 'Secado y cera', detail: 'Microfibra y cera a mano', price: { auto: 8, suv: 9, camioneta: 10 } },
  { id: 'motor', name: 'Lavado de motor', detail: 'Desengrasado y protector de plásticos', price: { auto: 10, suv: 12, camioneta: 12 } },
  { id: 'cabina', name: 'Cabina completa', detail: 'Aspirado, tapicería y tablero', price: { auto: 15, suv: 18, camioneta: 20 } },
]

export const STAGES: { short: string; title: string; text: string }[] = [
  {
    short: 'Llega',
    title: 'Tráela con todo el lodo.',
    text: 'Autolavado y detailing en Portoviejo. Baja y mira cómo la dejamos.',
  },
  {
    short: 'Espuma',
    title: 'Primero, la espuma.',
    text: 'Shampoo de pH neutro que afloja el lodo antes de que un guante toque la pintura. Así no se raya.',
  },
  {
    short: 'Brillo',
    title: 'Enjuague, secado y cera.',
    text: 'Agua a presión, microfibra limpia y una capa de cera a mano. El rojo vuelve a ser rojo.',
  },
  {
    short: 'Motor',
    title: 'El motor también cuenta.',
    text: 'Cubrimos lo eléctrico, desengrasamos y enjuagamos a baja presión. Los plásticos quedan protegidos.',
  },
  {
    short: 'Cabina',
    title: 'Adentro, sin una pizca de polvo.',
    text: 'Aspirado, alfombras, tapicería y acondicionador de tablero que no deja grasa ni reflejo.',
  },
  {
    short: 'Lista',
    title: 'Lista para la vía.',
    text: 'Este fue el servicio completo. Escoge solo lo que necesita la tuya.',
  },
]

export const PRODUCTS: { name: string; use: string; text: string }[] = [
  { name: 'Shampoo neutro', use: 'Carrocería', text: 'Espuma densa que levanta el lodo sin llevarse la cera.' },
  { name: 'Desengrasante', use: 'Motor', text: 'Corta aceite y tierra pegada sin resecar mangueras.' },
  { name: 'Cera en pasta', use: 'Pintura', text: 'Se aplica a mano. El agua resbala en vez de secarse encima.' },
  { name: 'Acondicionador', use: 'Tablero', text: 'Acabado mate y filtro para el sol de Manabí.' },
]

export const COMPARISONS = [
  { id: 'exterior', name: 'Exterior', before: 'lodo', after: 'limpia', alt: 'camioneta roja doble cabina' },
  { id: 'motor', name: 'Motor', before: 'motor-sucio', after: 'motor-limpio', alt: 'motor con el capó abierto' },
  { id: 'cabina', name: 'Cabina', before: 'cabina-sucia', after: 'cabina-limpia', alt: 'tablero y asientos delanteros' },
] as const

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
