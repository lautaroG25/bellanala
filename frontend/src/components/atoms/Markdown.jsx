import ReactMarkdown from 'react-markdown'

// Texto en Markdown (negritas, listas, párrafos) para descripciones y secciones.
export default function Markdown({ children, className = '' }) {
  return (
    <div className={`markdown ${className}`.trim()}>
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  )
}
