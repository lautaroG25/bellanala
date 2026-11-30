import { SITE } from '../config/site.js'

const fmt = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: SITE.moneda,
  maximumFractionDigits: 0,
})

export const formatPrecio = (valor) => (valor == null ? 'Consultar precio' : fmt.format(valor))
