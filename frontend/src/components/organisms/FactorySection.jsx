import Heading from '../atoms/Heading.jsx'
import Button from '../atoms/Button.jsx'
import Markdown from '../atoms/Markdown.jsx'
import { getPagina } from '../../content/pageLoader.js'
import { dividirPasos } from '../../content/pasos.js'
import { linkChat, mensajeFactory } from '../../content/chat.js'
import { registrarConversionWhatsApp } from '../../content/seguimiento.js'
import { SITE } from '../../config/site.js'

// Bellanala Factory: título, subtítulo, texto, pasos para comprar por mayor en tarjetas y botón al chat.
// Todo el texto sale de Paginas/factory.md.
export default function FactorySection() {
  const p = getPagina('factory')
  const { intro, comoComprar, pasos, despues } = dividirPasos(p.texto)
  return (
    <section id="factory" className="factory">
      <div className="factory__inner">
        <Heading level={2} className="factory__titulo">{p.titulo || 'Bellanala Factory'}</Heading>
        {p.subtitulo && <p className="factory__subtitulo">{p.subtitulo}</p>}
        {intro && <div className="factory__intro"><Markdown>{intro}</Markdown></div>}
        {comoComprar && <h3 className="factory__como">{comoComprar}</h3>}
        {pasos.length > 0 && (
          <ol className="factory__pasos">
            {pasos.map((paso, i) => (
              <li key={i} className="factory__paso">
                <span className="factory__num">{i + 1}</span>
                {paso.titulo && <h4 className="factory__paso-titulo">{paso.titulo}</h4>}
                <p>{paso.texto}</p>
              </li>
            ))}
          </ol>
        )}
        {despues && <div className="factory__nota"><Markdown>{despues}</Markdown></div>}
        <div className="factory__botones">
          <Button href={linkChat(mensajeFactory())} color="dark" size="lg" onClick={registrarConversionWhatsApp}>
            {p.boton || `Hablar con ${SITE.duena}`}
          </Button>
          <Button to="/probador" color="white" size="lg">Probador</Button>
        </div>
      </div>
    </section>
  )
}
