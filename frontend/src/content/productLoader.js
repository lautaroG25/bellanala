import { parseMd } from './parser.js'
import { slugify } from './slug.js'
import { resolverImagen } from './imagenes.js'

// Vite lee todos los .md de /Productos en tiempo de build.
const archivos = import.meta.glob('../../../Productos/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const lista = (t = '') => t.split(',').map((s) => s.trim()).filter(Boolean)
const lineas = (t = '') => t.split('\n').map((s) => s.trim()).filter(Boolean)
// "12.500", "$12500" -> 12500 ; vacío -> null (se muestra "Consultar precio")
const parsePrecio = (t = '') => {
  const n = Number(t.replace(/[^\d]/g, ''))
  return n > 0 ? n : null
}

// Convierte el texto de un .md en un producto. "imagenesDe" recibe las rutas escritas en # Imagenes
// y devuelve las URLs (el editor usa esto para mostrar siempre una imagen de prueba).
export function parseProducto(id, raw, imagenesDe = (rutas) => rutas.map((r) => resolverImagen('Productos', r)).filter(Boolean)) {
  const d = parseMd(raw)
  return {
    id,
    nombre: d.nombre ?? id,
    categoria: d.categoria ?? '',
    resumen: d.resumen ?? '',
    precio: parsePrecio(d.precio),
    tallas: lista(d.tallas ?? d.talla),
    imagenes: imagenesDe(lineas(d.imagenes ?? d.imagen)),
    orden: Number(d.orden ?? 999),
    descripcion: d.descripcion ?? '',
  }
}

const productos = Object.entries(archivos)
  .flatMap(([ruta, raw]) => {
    const id = ruta.match(/([^/]+)\.md$/)[1] // el nombre del archivo es la dirección del producto
    return id.startsWith('_') ? [] : [parseProducto(id, raw)]
  })
  .sort((a, b) => a.orden - b.orden || a.nombre.localeCompare(b.nombre))

export const getProductos = () => productos

export const getProducto = (id) => productos.find((p) => p.id === id) ?? null

export function getCategorias() {
  const mapa = new Map()
  for (const p of productos) {
    if (p.categoria && !mapa.has(slugify(p.categoria))) mapa.set(slugify(p.categoria), p.categoria)
  }
  return [...mapa].map(([slug, nombre]) => ({ slug, nombre }))
}
