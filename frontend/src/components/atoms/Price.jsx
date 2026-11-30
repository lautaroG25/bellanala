import { formatPrecio } from '../../content/format.js'

export default function Price({ valor, large = false }) {
  return <span className={`price ${large ? 'price--lg' : ''}`.trim()}>{formatPrecio(valor)}</span>
}
