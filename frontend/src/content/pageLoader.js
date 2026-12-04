import { parseMd } from './parser.js'
import { resolverImagen } from './imagenes.js'

// Textos de las secciones del inicio: Paginas/factory.md y Paginas/quienes-somos.md
const archivos = import.meta.glob('../../../Paginas/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function getPagina(nombre) {
  const clave = Object.keys(archivos).find((k) => k.endsWith(`/${nombre}.md`))
  const d = clave ? parseMd(archivos[clave]) : {}
  return {
    titulo: d.titulo ?? '',
    subtitulo: d.subtitulo ?? '',
    texto: d.texto ?? '',
    boton: d.boton ?? '',
    imagen: resolverImagen('Paginas', d.imagen),
  }
}
