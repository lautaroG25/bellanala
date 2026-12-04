import Heading from '../atoms/Heading.jsx'
import Button from '../atoms/Button.jsx'

// Mitad del inicio: título, frase destacada y detalles arriba; "ver más" abajo y centrado (baja a su sección).
export default function HeroPanel({ color, titulo, to, botonColor = 'yellow', destacado, detalles = [], boton = 'ver más' }) {
  return (
    <div className={`hero__panel hero__panel--${color}`}>
      <div className="hero__content">
        <Heading level={2} className="hero__title">{titulo}</Heading>
        <p className="hero__lead">{destacado}</p>
        {detalles.map((d) => (
          <p key={d} className="hero__text">{d}</p>
        ))}
      </div>
      <Button to={to} color={botonColor} aria-label={`${boton}: ${titulo}`}>{boton}</Button>
    </div>
  )
}
