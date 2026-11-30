import { useSearchParams } from 'react-router-dom'
import Heading from '../components/atoms/Heading.jsx'
import Text from '../components/atoms/Text.jsx'
import CategoryFilter from '../components/molecules/CategoryFilter.jsx'
import ProductGrid from '../components/organisms/ProductGrid.jsx'
import { getProductos, getCategorias } from '../content/productLoader.js'
import { slugify } from '../content/slug.js'
import { useTitulo } from '../hooks/useTitulo.js'

// Catálogo completo. La categoría elegida queda en la dirección (?categoria=totebags) para poder compartirla.
export default function CatalogPage() {
  useTitulo('Catálogo')
  const [params, setParams] = useSearchParams()
  const activa = params.get('categoria') ?? ''
  const productos = getProductos().filter((p) => !activa || slugify(p.categoria) === activa)
  return (
    <section className="section section--cream">
      <div className="container">
        <Heading level={1} className="section__title">Catálogo</Heading>
        <CategoryFilter
          categorias={getCategorias()}
          activa={activa}
          onChange={(slug) => setParams(slug ? { categoria: slug } : {})}
        />
        {productos.length > 0 ? <ProductGrid productos={productos} /> : <Text muted>No hay productos en esta categoría.</Text>}
      </div>
    </section>
  )
}
