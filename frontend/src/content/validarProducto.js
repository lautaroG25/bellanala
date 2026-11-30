import { parseMd, encabezadosDesconocidos } from './parser.js'

// Revisa el texto de un producto y devuelve { errores, avisos } en lenguaje simple.
export function validarProducto(raw) {
  const d = parseMd(raw)
  const errores = []
  const avisos = []
  if (!d.nombre) errores.push('Falta el campo "# Nombre" (o está vacío).')
  if (!d.resumen) avisos.push('Falta "# Resumen": es la frase corta que se ve en la tarjeta.')
  if (!d.imagenes && !d.imagen) avisos.push('Falta "# Imagenes". En esta vista se muestra una imagen de prueba.')
  if (d.precio && !/^[\s$]*\d[\d.\s]*$/.test(d.precio)) avisos.push('"# Precio" debe ser solo un número, por ejemplo 5000.')
  if (d.orden && Number.isNaN(Number(d.orden))) avisos.push('"# Orden" debe ser un número.')
  for (const t of encabezadosDesconocidos(raw)) {
    avisos.push(`La línea "# ${t}" no es un campo. Si es un subtítulo de la descripción, escribilo con ##.`)
  }
  return { errores, avisos }
}
