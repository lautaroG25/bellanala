// Imágenes referenciadas desde los .md con ruta relativa a su carpeta (Productos/ o Paginas/).
const imagenes = import.meta.glob(
  [
    '../../../Productos/imagenes/**/*.{svg,png,jpg,jpeg,webp,avif}',
    '../../../Paginas/imagenes/**/*.{svg,png,jpg,jpeg,webp,avif}',
  ],
  { query: '?url', import: 'default', eager: true },
)

export function resolverImagen(carpeta, ruta = '') {
  const limpia = ruta.replace(/^(\.\/|\.\.\/)+/, '').replace(/^\//, '')
  if (!limpia) return null
  const clave = Object.keys(imagenes).find((k) => k.endsWith(`/${carpeta}/${limpia}`))
  if (!clave && import.meta.env.DEV) {
    console.warn(`[imagen] "${ruta}" no existe en ${carpeta}/ (revisá mayúsculas y la ruta)`)
  }
  return clave ? imagenes[clave] : null
}
