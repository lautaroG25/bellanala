// Divide el "# Texto" de Paginas/factory.md en: intro, "¿Cómo comprar?", pasos numerados y nota final.
// Cada paso puede empezar con un título en negrita:  1. **Cotizá:** Pedí tu cotización...
export function dividirPasos(texto = '') {
  const pasos = []
  const antes = []
  const despues = []
  let comoComprar = ''
  texto
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .forEach((t) => {
      const num = t.match(/^\d+\.\s+(.*)$/)
      if (num) {
        const negrita = num[1].match(/^\*\*(.+?)\*\*\s*(.*)$/)
        pasos.push(negrita ? { titulo: negrita[1].replace(/:$/, ''), texto: negrita[2] } : { titulo: '', texto: num[1] })
      } else if (pasos.length) despues.push(t)
      else if (/^\*\*.+\*\*$/.test(t)) comoComprar = t.replace(/\*/g, '')
      else antes.push(t)
    })
  return { intro: antes.join('\n\n'), comoComprar, pasos, despues: despues.join('\n\n') }
}
