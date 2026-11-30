import { SITE } from '../../config/site.js'

export default function Footer() {
  const usuario = SITE.instagram.replace('@', '')
  return (
    <footer className="footer">
      <p className="footer__contact">
        <a href={`https://www.instagram.com/${usuario}/`} target="_blank" rel="noopener noreferrer">Instagram {SITE.instagram}</a>
        <span aria-hidden="true"> · </span>
        <a href={`tel:+54${SITE.telefono.replace(/\D/g, '')}`}>{SITE.telefono}</a>
        <span aria-hidden="true"> · </span>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
      <p>© {new Date().getFullYear()} {SITE.nombre}</p>
    </footer>
  )
}
