// Logos de las marcas que ya confiaron en Bellanala: cualquier imagen en Paginas/imagenes/marcas/.
// El nombre del archivo (sin extensión, con guiones) se usa como texto alternativo.
const archivos = import.meta.glob('../../../Paginas/imagenes/marcas/*.{svg,png,jpg,jpeg,webp,avif}', {
  query: '?url',
  import: 'default',
  eager: true,
})

export function getMarcas() {
  return Object.entries(archivos)
    .map(([ruta, src]) => {
      const archivo = ruta.split('/').pop().replace(/\.[^.]+$/, '')
      return { id: archivo, nombre: archivo.replace(/[-_]+/g, ' '), src }
    })
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
}
