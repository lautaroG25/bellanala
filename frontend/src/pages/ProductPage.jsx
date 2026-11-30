import { useParams } from 'react-router-dom'
import ProductDetail from '../components/organisms/ProductDetail.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { getProducto } from '../content/productLoader.js'
import { useTitulo } from '../hooks/useTitulo.js'

export default function ProductPage() {
  const { id } = useParams()
  const producto = getProducto(id)
  useTitulo(producto?.nombre ?? 'Producto no encontrado')
  if (!producto) return <NotFoundPage />
  return (
    <section className="section section--white">
      <div className="container">
        <ProductDetail key={producto.id} producto={producto} />
      </div>
    </section>
  )
}
