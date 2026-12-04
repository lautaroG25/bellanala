import Heading from '../atoms/Heading.jsx'
import Button from '../atoms/Button.jsx'
import { SITE } from '../../config/site.js'
import { linkChat, mensajeCotizacion } from '../../content/chat.js'
import { registrarConversionWhatsApp } from '../../content/seguimiento.js'

// Cierre de la web: llamado a contactar por WhatsApp, datos de contacto y entrega.
export default function Footer() {
  const usuario = SITE.instagram.replace('@', '')
  return (
    <footer className="footer">
      <div className="footer__inner">
        <Heading level={2} className="footer__titulo">¿Tenés una idea? La diseñamos juntos.</Heading>
        <Button href={linkChat(mensajeCotizacion())} color="yellow" onClick={registrarConversionWhatsApp}>
          Escribinos por WhatsApp
        </Button>
        <p className="footer__contact">
          <a href={`tel:+54${SITE.telefono.replace(/\D/g, '')}`}>{SITE.telefono}</a>
          <span aria-hidden="true"> · </span>
          <a href={`https://www.instagram.com/${usuario}/`} target="_blank" rel="noopener noreferrer">{SITE.instagram}</a>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <br />
          Retiro en Villa Pueyrredón o Villa Ballester · Envíos por Andreani, Correo Argentino o motomensajería
        </p>
        <p className="footer__copy">© {new Date().getFullYear()} {SITE.nombre}</p>
      </div>
    </footer>
  )
}
