import { useMemo, useState } from 'react'
import Heading from '../atoms/Heading.jsx'
import Text from '../atoms/Text.jsx'
import Button from '../atoms/Button.jsx'
import EditorMessages from '../molecules/EditorMessages.jsx'
import ProductCard from './ProductCard.jsx'
import ProductDetail from './ProductDetail.jsx'
import { parseProducto } from '../../content/productLoader.js'
import { validarProducto } from '../../content/validarProducto.js'
import { slugify } from '../../content/slug.js'
import imagenPrueba from '../../assets/imagen-prueba.svg'

const PLANTILLA = `# Nombre
Nombre del producto

# Categoria
Kits

# Resumen
Una frase corta para la tarjeta.

# Precio
5000

# Tallas
S, M, L

# Imagenes
imagenes/mi-producto.png

# Orden
1

# Descripcion
Texto completo del producto. Se puede usar **negrita** y listas:

- Primer punto
- Segundo punto
`

// Siempre se muestra la imagen de prueba: una por cada línea de "# Imagenes" (o una sola si no hay).
const conImagenDePrueba = (rutas) => (rutas.length ? rutas : ['prueba']).map(() => imagenPrueba)

function descargar(nombreArchivo, texto) {
  const blob = new Blob([texto.replace(/\r\n/g, '\n')], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nombreArchivo
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function ProductEditor() {
  const [texto, setTexto] = useState(PLANTILLA)
  const producto = useMemo(() => parseProducto('vista-previa', texto, conImagenDePrueba), [texto])
  const { errores, avisos } = useMemo(() => validarProducto(texto), [texto])
  const nombreArchivo = `${slugify(producto.nombre) || 'producto'}.md`

  return (
    <div className="editor">
      <div className="editor__intro">
        <Heading level={1} className="section__title">Editor de productos</Heading>
        <Text muted>
          Escribí el producto a la izquierda y mirá cómo queda a la derecha. Cuando esté listo, descargá el archivo
          y enviáselo a Paula. Las fotos de esta vista son siempre una imagen de prueba.
        </Text>
      </div>

      <div className="editor__cols">
        <div className="editor__col">
          <label htmlFor="editor-texto" className="editor__label">Archivo .md</label>
          <textarea
            id="editor-texto"
            className="editor__text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            spellCheck="false"
            autoCapitalize="off"
          />
          <EditorMessages errores={errores} avisos={avisos} />
          <div className="editor__actions">
            <Button color="blue" onClick={() => descargar(nombreArchivo, texto)} disabled={errores.length > 0}>
              Descargar {nombreArchivo}
            </Button>
            <Button color="yellow" onClick={() => setTexto(PLANTILLA)}>Empezar de nuevo</Button>
          </div>
        </div>

        <div className="editor__preview" aria-label="Vista previa">
          <Heading level={2} className="editor__sub">Tarjeta</Heading>
          <div className="editor__card"><ProductCard producto={producto} sinEnlace /></div>
          <Heading level={2} className="editor__sub">Ficha</Heading>
          <ProductDetail producto={producto} previa />
        </div>
      </div>
    </div>
  )
}
