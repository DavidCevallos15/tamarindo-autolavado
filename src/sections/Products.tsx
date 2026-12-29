import { asset, PRODUCTS } from '../data/content'

export function Products() {
  return (
    <section id="productos" className="bg-foam text-tile-900">
      <div className="px-gutter pb-10 pt-20 md:pt-28">
        <h2 className="max-w-[16ch] text-[clamp(2.25rem,5.5vw,5rem)]">Cuatro productos y ninguno sobra.</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-tile-600">
          Cada parte del carro se ensucia distinto. Por eso no usamos lo mismo para la pintura, el motor y el tablero.
        </p>
      </div>
      <img
        src={asset('img/productos-1800.webp')}
        srcSet={`${asset('img/productos-900.webp')} 900w, ${asset('img/productos-1800.webp')} 1800w`}
        sizes="100vw"
        width={1800}
        height={1012}
        loading="lazy"
        alt="Shampoo ámbar, desengrasante, cera en pasta con microfibra y acondicionador sobre azulejo verde mojado"
        className="aspect-[4/3] w-full object-cover md:aspect-[21/9] md:object-[50%_72%]"
      />
      <ul className="grid gap-px bg-tile-300/50 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p) => (
          <li key={p.name} className="bg-foam px-gutter py-8 lg:px-8">
            <h3 className="text-2xl">{p.name}</h3>
            <p className="mt-1 font-medium text-amber-deep">{p.use}</p>
            <p className="mt-3 max-w-[34ch] leading-relaxed text-tile-600">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
