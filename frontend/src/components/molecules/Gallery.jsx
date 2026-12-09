import { useEffect, useState } from 'react'
import Image from '../atoms/Image.jsx'

// Foto principal + miniaturas para cambiarla. Al tocar la foto se abre completa (sin recortar) en pantalla grande.
export default function Gallery({ imagenes, alt }) {
  const [actual, setActual] = useState(0)
  const [ampliada, setAmpliada] = useState(false)
  const total = imagenes.length

  useEffect(() => {
    if (!ampliada) return undefined
    const tecla = (e) => {
      if (e.key === 'Escape') setAmpliada(false)
      if (e.key === 'ArrowRight') setActual((i) => (i + 1) % total)
      if (e.key === 'ArrowLeft') setActual((i) => (i - 1 + total) % total)
    }
    document.addEventListener('keydown', tecla)
    const antes = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.style.overflow = antes
    }
  }, [ampliada, total])

  if (total === 0) return <div className="gallery__empty">Sin imagen</div>
  return (
    <div className="gallery">
      <button type="button" className="gallery__zoom" onClick={() => setAmpliada(true)} aria-label="Ver la imagen completa">
        <Image className="gallery__main" src={imagenes[actual]} alt={alt} />
      </button>
      {total > 1 && (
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
      {ampliada && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setAmpliada(false)}>
          <button type="button" className="lightbox__cerrar" onClick={() => setAmpliada(false)} aria-label="Cerrar">×</button>
          {total > 1 && (
            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); setActual((actual - 1 + total) % total) }} aria-label="Imagen anterior">‹</button>
          )}
          <img className="lightbox__img" src={imagenes[actual]} alt={alt} onClick={(e) => e.stopPropagation()} />
          {total > 1 && (
            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); setActual((actual + 1) % total) }} aria-label="Imagen siguiente">›</button>
          )}
        </div>
      )}
    </div>
  )
}
