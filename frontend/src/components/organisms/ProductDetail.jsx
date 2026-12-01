import { useState } from 'react'
import { Link } from 'react-router-dom'
import Heading from '../atoms/Heading.jsx'
import Price from '../atoms/Price.jsx'
import Markdown from '../atoms/Markdown.jsx'
import Button from '../atoms/Button.jsx'
import Icon from '../atoms/Icon.jsx'
import Gallery from '../molecules/Gallery.jsx'
import SizePicker from '../molecules/SizePicker.jsx'
import { linkChat, mensajeProducto } from '../../content/chat.js'
import { registrarConversionWhatsApp } from '../../content/seguimiento.js'
import { SITE } from '../../config/site.js'

// Ficha del producto: imágenes, texto, precio, tallas (si usa) y "Hacer pedido" -> chat con el mensaje listo.
export default function ProductDetail({ producto, previa = false }) {
  const [talla, setTalla] = useState('')
  const usaTallas = producto.tallas.length > 0
  const precios = Object.fromEntries(producto.opciones.map((o) => [o.nombre, o.precio]))
  const elegido = talla ? precios[talla] : null
  return (
    <article className="detail">
      {!previa && <Link to="/productos" className="detail__back">← Volver al catálogo</Link>}
      <div className="detail__grid">
        <Gallery imagenes={producto.imagenes} alt={producto.nombre} />
        <div className="detail__info">
          {producto.categoria && <span className="chip">{producto.categoria}</span>}
          <Heading level={1} className="detail__title">{producto.nombre}</Heading>
          <Price valor={elegido ?? producto.precio} desde={elegido == null && producto.precioDesde} large />
          <Markdown>{producto.descripcion || producto.resumen}</Markdown>
          {usaTallas && <SizePicker tallas={producto.tallas} valor={talla} onChange={setTalla} precios={precios} />}
          <Button
            href={linkChat(mensajeProducto(producto.nombre, talla))}
            color="pink"
            size="lg"
            onClick={previa ? undefined : registrarConversionWhatsApp}
          >
            <Icon name="chat" size={22} /> Hacer pedido
          </Button>
          <p className="text text--muted">
            Se abre el chat con {SITE.duena} con el mensaje ya escrito
            {usaTallas && !talla ? '. Elegí una talla para incluirla.' : '.'}
          </p>
        </div>
      </div>
    </article>
  )
}
