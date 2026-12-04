// Formato de los .md (cada campo es un encabezado de nivel 1 solo en su línea):
//   Productos:  # Nombre / # Categoria / # Resumen / # Precio / # Tallas / # Imagenes / # Orden / # Descripcion
//   Páginas:    # Titulo / # Subtitulo (opcional) / # Imagen / # Boton / # Texto
// Cada campo dura hasta el siguiente encabezado. Dentro de "Descripcion" o "Texto" no uses un "#" solo.
const CLAVES =
  'Nombre|Categor[ií]a|Resumen|Precio|Tallas?|Im[aá]gen(?:es)?|Orden|Descripci[oó]n|T[ií]tulo|Subt[ií]tulo|Bot[oó]n|Texto'
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function parseMd(raw) {
  const texto = raw.replace(/\r\n/g, '\n')
  const re = new RegExp(`^#[ \\t]*(${CLAVES})[ \\t]*$`, 'gim')
  const marcas = []
  let m
  while ((m = re.exec(texto)) !== null) {
    marcas.push({ clave: norm(m[1]), inicio: m.index, fin: re.lastIndex })
  }
  const resultado = {}
  marcas.forEach((marca, i) => {
    const hasta = i + 1 < marcas.length ? marcas[i + 1].inicio : texto.length
    resultado[marca.clave] = texto.slice(marca.fin, hasta).trim()
  })
  return resultado
}

// Líneas "# algo" que no son un campo conocido (suele ser un subtítulo mal escrito: debería ser "##").
export function encabezadosDesconocidos(raw) {
  const campos = new RegExp(`^(${CLAVES})$`, 'i')
  return [...raw.replace(/\r\n/g, '\n').matchAll(/^#[ \t]+(.+?)[ \t]*$/gm)]
    .map((m) => m[1])
    .filter((t) => !campos.test(t))
}
