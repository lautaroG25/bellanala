import { Link } from 'react-router-dom'
import Image from '../atoms/Image.jsx'
import Price from '../atoms/Price.jsx'
import Button from '../atoms/Button.jsx'
import { COLORES } from '../../config/site.js'

// Toda la tarjeta es un enlace a la ficha del producto ("sinEnlace" la deja como vista previa).
export default function ProductCard({ producto, indice = 0, sinEnlace = false, pedido = false }) {
  // Variante del inicio: foto, nombre y botón "Ver más" llevan a la ficha del producto.
  if (pedido) {
    const ficha = `/productos/${producto.id}`
    return (
      <article className="pcard pcard--pedido">
        <Link to={ficha} className="pcard__img" aria-label={`Ver ${producto.nombre}`}>
          {producto.imagenes[0] ? <Image src={producto.imagenes[0]} alt={producto.nombre} /> : <div className="pcard__ph" />}
        </Link>
        <h3 className="pcard__name"><Link to={ficha}>{producto.nombre}</Link></h3>
        {producto.resumen && <p className="pcard__text">{producto.resumen}</p>}
        <Price valor={producto.precio} desde={producto.precioDesde} />
        <Button to={ficha} color="pink">Ver más</Button>
      </article>
    )
  }
  const contenido = (
    <>
      <div className="pcard__img">
        {producto.imagenes[0] ? <Image src={producto.imagenes[0]} alt={producto.nombre} /> : <div className="pcard__ph" />}
      </div>
      <div className="pcard__body">
        <h3 className="pcard__name">{producto.nombre}</h3>
        {producto.resumen && <p className="pcard__text">{producto.resumen}</p>}
        <Price valor={producto.precio} desde={producto.precioDesde} />
        <Button as="span" color={COLORES[indice % COLORES.length]} size="sm">ver más</Button>
      </div>
    </>
  )
  return sinEnlace ? (
    <div className="pcard">{contenido}</div>
  ) : (
    <Link to={`/productos/${producto.id}`} className="pcard">{contenido}</Link>
  )
}
