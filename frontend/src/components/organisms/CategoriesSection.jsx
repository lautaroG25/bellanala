import { Link } from 'react-router-dom'
import Heading from '../atoms/Heading.jsx'
import logo from '../../assets/logo.png'
import { getCategoriasInicio } from '../../content/categoriasInicio.js'
import { registrarConversionWhatsApp } from '../../content/seguimiento.js'

// Inicio: tarjetas con foto, título y frase. Las de WhatsApp abren el chat con el mensaje ya escrito.
// Los títulos, textos y enlaces se editan en content/categoriasInicio.js.
export default function CategoriesSection() {
  return (
    <section id="categorias" className="categorias">
      <div className="categorias__inner">
        <Heading level={2} className="section__title section__title--izq">¿Qué estás buscando?</Heading>
        <ul className="categorias__grid">
          {getCategoriasInicio().map((c) => {
            const contenido = (
              <>
                <span className="categoria__img">
                  {c.imagen ? <img src={c.imagen} alt={c.titulo} loading="lazy" /> : <img className="categoria__logo" src={logo} alt="" loading="lazy" />}
                </span>
                <strong className="categoria__nombre">{c.titulo}</strong>
                <span className="categoria__texto">{c.texto}</span>
              </>
            )
            return (
              <li key={c.id}>
                {c.externo ? (
                  <a className="categoria" href={c.enlace} target="_blank" rel="noopener noreferrer" onClick={registrarConversionWhatsApp}>{contenido}</a>
                ) : (
                  <Link className="categoria" to={c.enlace}>{contenido}</Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
