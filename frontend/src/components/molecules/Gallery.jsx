import { useState } from 'react'
import Image from '../atoms/Image.jsx'

// Foto principal + miniaturas para cambiarla.
export default function Gallery({ imagenes, alt }) {
  const [actual, setActual] = useState(0)
  if (imagenes.length === 0) return <div className="gallery__empty">Sin imagen</div>
  return (
    <div className="gallery">
      <Image className="gallery__main" src={imagenes[actual]} alt={alt} />
      {imagenes.length > 1 && (
        <ul className="gallery__thumbs">
          {imagenes.map((src, i) => (
            <li key={i}>
              <button
                type="button"
                className={`gallery__thumb ${i === actual ? 'gallery__thumb--active' : ''}`.trim()}
                onClick={() => setActual(i)}
                aria-label={`Ver imagen ${i + 1}`}
                aria-current={i === actual}
              >
                <Image src={src} alt="" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
