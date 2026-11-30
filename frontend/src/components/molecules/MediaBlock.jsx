import Image from '../atoms/Image.jsx'

// Imagen a la izquierda y texto a la derecha (en celular, imagen arriba y texto abajo).
export default function MediaBlock({ imagen, alt, circle = false, children }) {
  return (
    <div className="media">
      <div className={`media__img ${circle ? 'media__img--circle' : ''}`.trim()}>
        {imagen ? <Image src={imagen} alt={alt} /> : <div className="media__ph" />}
      </div>
      <div className="media__body">{children}</div>
    </div>
  )
}
