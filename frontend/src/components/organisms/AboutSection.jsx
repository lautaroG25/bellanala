import Heading from '../atoms/Heading.jsx'
import Markdown from '../atoms/Markdown.jsx'
import MediaBlock from '../molecules/MediaBlock.jsx'
import { getPagina } from '../../content/pageLoader.js'

export default function AboutSection() {
  const p = getPagina('quienes-somos')
  return (
    <section id="quienes-somos" className="section section--cream">
      <div className="container">
        <Heading level={2} className="section__title">{p.titulo || '¿Quiénes somos?'}</Heading>
        <MediaBlock imagen={p.imagen} alt={p.titulo} circle>
          <Markdown>{p.texto}</Markdown>
        </MediaBlock>
      </div>
    </section>
  )
}
