import { Link } from 'react-router-dom'
import Image from '../atoms/Image.jsx'

// Círculo con la foto del producto + su nombre (menú desplegable de Productos).
export default function ProductThumb({ producto, color, onClick }) {
  return (
    <Link to={`/productos/${producto.id}`} className="thumb" onClick={onClick}>
      <span className={`thumb__circle thumb__circle--${color}`}>
        {producto.imagenes[0] && <Image src={producto.imagenes[0]} alt="" />}
      </span>
      <span className="thumb__name">{producto.nombre}</span>
    </Link>
  )
}
