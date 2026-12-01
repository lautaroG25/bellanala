import { formatPrecio } from '../../content/format.js'

export default function Price({ valor, large = false, desde = false }) {
  return (
    <span className={`price ${large ? 'price--lg' : ''}`.trim()}>
      {desde && valor != null ? 'Desde ' : ''}{formatPrecio(valor)}
    </span>
  )
}
