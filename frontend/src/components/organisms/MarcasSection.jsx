import Heading from '../atoms/Heading.jsx'
import BrandLogos from '../molecules/BrandLogos.jsx'
import { getMarcas } from '../../content/marcas.js'

// Sección blanca con el carrusel de logos de las marcas que ya confiaron en Bellanala.
export default function MarcasSection() {
  const marcas = getMarcas()
  if (!marcas.length) return null
  return (
    <section className="marcas" aria-label="Marcas que confiaron en nosotros">
      <div className="marcas__inner">
        <Heading level={2} className="marcas__titulo">Marcas que ya confiaron en nosotros</Heading>
        <BrandLogos marcas={marcas} />
      </div>
    </section>
  )
}
