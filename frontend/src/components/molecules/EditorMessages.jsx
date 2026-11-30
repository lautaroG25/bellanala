// Errores (hay que arreglarlos) y avisos (conviene revisarlos) del producto que se está escribiendo.
export default function EditorMessages({ errores, avisos }) {
  if (errores.length === 0 && avisos.length === 0) {
    return <p className="editor__ok" role="status">Todo en orden: el producto está completo.</p>
  }
  return (
    <ul className="editor__msgs" role="status">
      {errores.map((m) => <li key={m} className="editor__msg editor__msg--error">{m}</li>)}
      {avisos.map((m) => <li key={m} className="editor__msg">{m}</li>)}
    </ul>
  )
}
