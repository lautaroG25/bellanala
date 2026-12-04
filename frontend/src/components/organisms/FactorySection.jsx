import Heading from '../atoms/Heading.jsx'
import Button from '../atoms/Button.jsx'
import Icon from '../atoms/Icon.jsx'
import Markdown from '../atoms/Markdown.jsx'
import MediaBlock from '../molecules/MediaBlock.jsx'
import BrandLogos from '../molecules/BrandLogos.jsx'
import { getMarcas } from '../../content/marcas.js'
import { getPagina } from '../../content/pageLoader.js'
import { linkChat, mensajeFactory } from '../../content/chat.js'
import { registrarConversionWhatsApp } from '../../content/seguimiento.js'
import { SITE } from '../../config/site.js'

// Imagen a la izquierda, texto a la derecha y, debajo, el botón que abre el chat con la dueña.
export default function FactorySection() {
  const p = getPagina('factory')
  return (
    <section id="factory" className="section section--white">
      <div className="container">
        <Heading level={2} className="section__title">{p.titulo || 'Bellanala Factory'}</Heading>
        {p.subtitulo && <p className="section__subtitle">{p.subtitulo}</p>}
        <MediaBlock imagen={p.imagen} alt={p.titulo}>
          <Markdown>{p.texto}</Markdown>
        </MediaBlock>
        <div className="section__cta">
          <Button href={linkChat(mensajeFactory())} onClick={registrarConversionWhatsApp}>
            <Icon name="chat" size={20} /> {p.boton || `Hablar con ${SITE.duena}`}
          </Button>
        </div>
        <BrandLogos titulo="Marcas que ya confiaron en nosotros" marcas={getMarcas()} />
      </div>
    </section>
  )
}
