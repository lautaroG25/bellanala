// Tarjetas de la sección "Categorías" del inicio. Para cambiar un título, un texto o un enlace, editá esta lista.
//  - Todas las tarjetas llevan a la sección Bellanala Factory (enlace en getCategoriasInicio, abajo).
//  - La foto es Paginas/imagenes/categorias/<id>.jpg. Si no existe, se muestra el logo de Bellanala.
const fotos = import.meta.glob('../../../Paginas/imagenes/categorias/*.{jpg,jpeg,png,webp,avif}', {
  query: '?url',
  import: 'default',
  eager: true,
})
const foto = (id) => Object.entries(fotos).find(([ruta]) => new RegExp(`/${id}\\.[a-z]+$`).test(ruta))?.[1] ?? null

const LISTA = [
  { id: 'ropa-para-tu-empresa', titulo: 'Ropa para tu empresa', texto: 'Buzos y remeras con tu identidad.', mensaje: 'Hola! Quiero ropa para mi empresa' },
  { id: 'para-tu-equipo', titulo: 'Para tu equipo', texto: 'Camisetas y banderas.', mensaje: 'Hola! Quiero cotizar para mi equipo' },
  { id: 'a-medida', titulo: 'A medida', texto: 'Si no lo tenemos, lo diseñamos.', mensaje: 'Hola! Tengo una idea para diseñar' },
  { id: 'regalos-de-fin-de-ano', titulo: 'Regalos de fin de año', texto: 'Kits para equipos, clientes y familia.', mensaje: 'Hola! Quiero regalos de fin de año' },
  { id: 'verano-y-mate', titulo: 'Verano y mate', texto: 'Bolsos playeros y sets materos.', to: '/productos?categoria=sets' },
  { id: 'eventos-e-inauguraciones', titulo: 'Eventos e inauguraciones', texto: 'Cintas y banderas con tu logo.', mensaje: 'Hola! Quiero cotizar para un evento' },
]

export const getCategoriasInicio = () =>
  LISTA.map((c) => ({
    ...c,
    imagen: foto(c.id),
    // Todas las tarjetas llevan a la sección Bellanala Factory (cómo comprar).
    enlace: '/#factory',
    externo: false,
  }))
