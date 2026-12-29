# Tamarindo

Landing de demostración para un autolavado ficticio de Portoviejo. El scroll lava una camioneta: exterior, motor y cabina.

React 19, Vite, TypeScript y Tailwind v4. Sin librerías de animación.

```bash
npm install
npm run dev
npm run build
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Textos, precios y productos | `src/data/content.ts` |
| Orden y duración de las etapas del scroll | `src/data/timeline.ts` |
| Colores y tipografía | `src/index.css` (`@theme`) |
| Número de WhatsApp | `src/sections/Booking.tsx` (`https://wa.me/593...?text=`) |

## Cuadros del scroll

Los clips originales de Google Flow van en `media-src/` (fuera de git). `npm run frames` los convierte a WebP con ffmpeg: 216 cuadros en 1280x720 para escritorio y 780x600 para móvil. Si cambia la cantidad de cuadros, hay que cambiarla también en `timeline.ts`.
