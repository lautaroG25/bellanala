import Heading from '../atoms/Heading.jsx'
import Button from '../atoms/Button.jsx'
import ProductGrid from './ProductGrid.jsx'
import { getProductos } from '../../content/productLoader.js'
import { SITE } from '../../config/site.js'

// Inicio: solo los primeros 8 productos (4 en celular, ver CSS) y un "ver más" que lleva al catálogo completo.
export default function ProductsSection() {
  const productos = getProductos().slice(0, SITE.productosEnInicio)
  return (
    <section id="productos" className="section section--cream">
      <div className="container">
        <Heading level={2} className="section__title">Productos</Heading>
        <ProductGrid productos={productos} className="grid--inicio" />
        <div className="section__cta">
          <Button to="/productos">ver más</Button>
        </div>
      </div>
    </section>
  )
}
