import Heading from '../atoms/Heading.jsx'

// Carrusel infinito de logos: la lista se repite dos veces para que el bucle no tenga saltos
// y los bordes se difuminan con una máscara en CSS.
export default function BrandLogos({ titulo, marcas }) {
  if (!marcas.length) return null
  // Con pocas marcas se repite más para que la cinta siempre llene el ancho.
  const base = marcas.length < 6 ? [...marcas, ...marcas] : marcas
  return (
    <div className="brands">
      {titulo && <Heading level={3} className="brands__title">{titulo}</Heading>}
      <div className="brands__marquee">
        <ul className="brands__track">
          {[0, 1].flatMap((copia) =>
            base.map((m) => (
              <li key={`${copia}-${m.id}`} className="brands__item" aria-hidden={copia === 1 || undefined}>
                <img src={m.src} alt={copia === 0 ? m.nombre : ''} loading="lazy" className="brands__img" />
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  )
}
