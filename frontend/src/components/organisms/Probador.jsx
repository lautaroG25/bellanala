import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import SelectorColor from '../molecules/SelectorColor.jsx'
import { linkChat, mensajeProbador } from '../../content/chat.js'
import { registrarConversionWhatsApp } from '../../content/seguimiento.js'
import { REMERA, CUELLO, ZONA, ANCHO, ALTO } from '../../content/remera.js'
import { TOTEBAG, ZONA_TOTEBAG } from '../../content/totebag.js'
// "?inline" mete la imagen dentro del código: así también sale en el PNG que se descarga.
import sombras from '../../assets/probador/sombras.webp?inline'
import sombrasTotebag from '../../assets/probador/sombras-totebag.webp?inline'
import { TEXTURAS, PatronTextura } from '../../content/texturas.jsx'

// Telas: una textura de grises (sacada de la carta de telas) que se mezcla con el color de la remera y las fotos.
// Cada una se descarga recién cuando se elige. Para sumar una, agregá su imagen en assets/probador/telas y una línea acá.
const TELAS = [
  { id: 'ninguna', nombre: 'Sin tela', cargar: null },
  { id: 'algodon', nombre: 'Algodón', cargar: () => import('../../assets/probador/telas/tela-algodon.webp?inline') },
  { id: 'lino', nombre: 'Lino', cargar: () => import('../../assets/probador/telas/tela-lino.webp?inline') },
  { id: 'denim', nombre: 'Denim', cargar: () => import('../../assets/probador/telas/tela-denim.webp?inline') },
]
// Fondos: se descargan recién cuando se eligen. "propio" es la imagen que sube el cliente (no sale de su computadora).
const FONDOS = [
  { id: 'blanco', nombre: 'Blanco liso', cargar: null },
  { id: 'grafiti', nombre: 'Persiana con grafiti', cargar: () => import('../../assets/probador/fondos/fondo-grafiti.webp?inline') },
  { id: 'ladrillos', nombre: 'Pared de ladrillos', cargar: () => import('../../assets/probador/fondos/fondo-ladrillos.webp?inline') },
  { id: 'ruta', nombre: 'Ruta', cargar: () => import('../../assets/probador/fondos/fondo-ruta.webp?inline') },
  { id: 'calle', nombre: 'Calle junto al mar', cargar: () => import('../../assets/probador/fondos/fondo-calle.webp?inline') },
  { id: 'playa', nombre: 'Playa', cargar: () => import('../../assets/probador/fondos/fondo-playa.webp?inline') },
  { id: 'propio', nombre: 'Subir mi propio fondo…', cargar: null },
]
// Modelos sobre los que se prueba el diseño. Para sumar otro: su silueta, su mapa de sombras y su zona de estampado.
const MODELOS = {
  remera: { nombre: 'Remera', forma: REMERA, cuello: CUELLO, zona: ZONA, caja: { cx: 300, cy: 320, ancho: 510, alto: 560 }, sombras },
  totebag: { nombre: 'Tote bag', forma: TOTEBAG, cuello: null, zona: ZONA_TOTEBAG, caja: { cx: 300, cy: 325, ancho: 314, alto: 570 }, sombras: sombrasTotebag },
}
const ESCALA_CON_FONDO = 0.6 // con un fondo de imagen la remera se achica para que se vea la escena
const MAX_FOTOS = 12 // cantidad máxima de fotos a la vez
const LADO_TELA = 37.5 // tamaño con el que se repite cada textura sobre la remera (antes 150)

// Colores iniciales (son colores de content/paletas.js). Para cambiar el aspecto por defecto, tocá solo esta lista.
const INICIAL = {
  remera: { color: '#f4f4f4', textura: 'lisa', colorTextura: '#8dd2de' },
}

function Selector({ titulo, valor, onChange, mostrarColores }) {
  return (
    <fieldset className="probador__grupo">
      <legend>{titulo}</legend>
      {mostrarColores && <SelectorColor etiqueta="Color" valor={valor.color} onChange={(color) => onChange({ ...valor, color })} />}
      <label className="probador__campo">
        <span>Textura</span>
        <select value={valor.textura} onChange={(e) => onChange({ ...valor, textura: e.target.value })}>
          {TEXTURAS.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
        </select>
      </label>
      {mostrarColores && valor.textura !== 'lisa' && (
        <SelectorColor etiqueta="Color de la textura" valor={valor.colorTextura} onChange={(colorTextura) => onChange({ ...valor, colorTextura })} />
      )}
    </fieldset>
  )
}

// Probador de diseños: las fotos se leen en el navegador del cliente (FileReader) y no se envían a ningún servidor.
// "mostrarColores" prende o apaga los selectores de color (por ahora la remera es blanca y se dejan visibles para la demo).
export default function Probador({ mostrarColores = true, modeloInicial = 'remera' }) {
  const [modelo, setModelo] = useState(modeloInicial in MODELOS ? modeloInicial : 'remera')
  const M = MODELOS[modelo]
  const [disenos, setDisenos] = useState([]) // cada foto: { id, nombre, src, nw, nh, escala, x, y }
  const [sel, setSel] = useState(null) // id de la foto seleccionada
  const [error, setError] = useState('')
  const [resultado, setResultado] = useState(null) // imagen final para "Ver resultado final"
  const [remera, setRemera] = useState(INICIAL.remera)
  const [fondoId, setFondoId] = useState('blanco')
  const [fondoImg, setFondoImg] = useState(null) // imagen de fondo elegida, ya descargada
  const [fondoPropio, setFondoPropio] = useState(null) // fondo subido por el cliente (data URL)
  const [tela, setTela] = useState('algodon')
  const [telaImg, setTelaImg] = useState(null) // imagen de la tela elegida, ya descargada
  const svgRef = useRef(null)
  const marcoRef = useRef(null)
  const [flotante, setFlotante] = useState(false) // en el celular, al bajar, la muestra queda flotando arriba a la derecha
  const [altoMarco, setAltoMarco] = useState(0)
  const grupoRef = useRef(null)
  const arrastre = useRef(null)
  const contador = useRef(0)

  const leer = (archivo) =>
    new Promise((ok, fallo) => {
      const lector = new FileReader()
      lector.onerror = () => fallo(new Error('lectura'))
      lector.onload = () => {
        const img = new Image()
        img.onerror = () => fallo(new Error('imagen'))
        img.onload = () => ok({ src: lector.result, nw: img.naturalWidth || 1, nh: img.naturalHeight || 1 })
        img.src = lector.result
      }
      lector.readAsDataURL(archivo)
    })

  const elegirFotos = async (e) => {
    const archivos = Array.from(e.target.files ?? [])
    e.target.value = '' // permite volver a elegir el mismo archivo
    if (!archivos.length) return
    const imagenes = archivos.filter((a) => a.type.startsWith('image/'))
    const cupo = MAX_FOTOS - disenos.length
    setError(
      imagenes.length < archivos.length
        ? 'Algunos archivos no eran imágenes y se omitieron.'
        : imagenes.length > cupo
          ? `Podés usar hasta ${MAX_FOTOS} fotos a la vez.`
          : '',
    )
    const nuevas = []
    for (const archivo of imagenes.slice(0, Math.max(cupo, 0))) {
      try {
        const { src, nw, nh } = await leer(archivo)
        const n = disenos.length + nuevas.length
        contador.current += 1
        nuevas.push({ id: contador.current, nombre: archivo.name, src, nw, nh, escala: 1, giro: 0, x: (n % 5) * 18, y: (n % 5) * 18 })
      } catch {
        setError(`No se pudo leer ${archivo.name}.`)
      }
    }
    if (nuevas.length) {
      setDisenos((d) => [...d, ...nuevas])
      setSel(nuevas[nuevas.length - 1].id)
    }
  }

  const elegirFondo = async (e) => {
    const archivo = e.target.files?.[0]
    e.target.value = ''
    if (!archivo) return
    if (!archivo.type.startsWith('image/')) {
      setError('El fondo tiene que ser una imagen.')
      return
    }
    try {
      const { src } = await leer(archivo)
      setFondoPropio(src)
      setError('')
    } catch {
      setError(`No se pudo leer ${archivo.name}.`)
    }
  }

  const cambiar = (id, cambios) => setDisenos((d) => d.map((x) => (x.id === id ? { ...x, ...cambios } : x)))
  const quitar = (id) => {
    const resto = disenos.filter((x) => x.id !== id)
    setDisenos(resto)
    if (sel === id) setSel(resto.length ? resto[resto.length - 1].id : null)
  }
  useEffect(() => {
    let vigente = true
    const cargar = TELAS.find((t) => t.id === tela)?.cargar
    if (!cargar) {
      setTelaImg(null)
      return undefined
    }
    cargar().then((m) => { if (vigente) setTelaImg(m.default) })
    return () => { vigente = false }
  }, [tela])
  useEffect(() => {
    let vigente = true
    if (fondoId === 'propio') {
      setFondoImg(fondoPropio)
      return undefined
    }
    const cargar = FONDOS.find((f) => f.id === fondoId)?.cargar
    if (!cargar) {
      setFondoImg(null)
      return undefined
    }
    cargar().then((m) => { if (vigente) setFondoImg(m.default) })
    return () => { vigente = false }
  }, [fondoId, fondoPropio])
  useEffect(() => {
    const marco = marcoRef.current
    if (!marco || typeof IntersectionObserver === 'undefined') return undefined
    let flota = false
    const obs = new IntersectionObserver(([e]) => {
      const abajo = e.boundingClientRect.top < 0 // se bajó más allá del comienzo de la muestra
      // Histéresis: flota cuando queda a la vista el 40% o menos y vuelve a su lugar recién al verse el 55%,
      // así no titila cuando el dedo se queda justo en el límite.
      flota = flota ? abajo && e.intersectionRatio < 0.55 : abajo && e.intersectionRatio <= 0.4
      if (flota) setAltoMarco((h) => h || marco.getBoundingClientRect().height)
      setFlotante(flota)
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) })
    obs.observe(marco)
    return () => obs.disconnect()
  }, [])
  const subirALaMuestra = () => marcoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const actual = disenos.find((x) => x.id === sel) ?? null

  const aUnidades = (e) => {
    const svg = grupoRef.current // coordenadas de la remera (ya con su escala)
    const p = svgRef.current.createSVGPoint()
    p.x = e.clientX
    p.y = e.clientY
    return p.matrixTransform(svg.getScreenCTM().inverse())
  }
  const empezar = (e, d) => {
    setSel(d.id)
    const p = aUnidades(e)
    arrastre.current = { id: d.id, dx: p.x - d.x, dy: p.y - d.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const mover = (e) => {
    if (!arrastre.current) return
    const p = aUnidades(e)
    cambiar(arrastre.current.id, { x: p.x - arrastre.current.dx, y: p.y - arrastre.current.dy })
  }
  const soltar = () => { arrastre.current = null }

  // Arma la imagen final (sin el recuadro de selección) y se la entrega a "alTerminar" como canvas.
  const generarImagen = (alTerminar) => {
    const copia = svgRef.current.cloneNode(true)
    copia.querySelectorAll('.probador__sel').forEach((n) => n.remove()) // el recuadro de selección no va en la imagen
    const xml = new XMLSerializer().serializeToString(copia)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 1200
      canvas.height = Math.round((1200 * ALTO) / ANCHO)
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      alTerminar(canvas)
    }
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`
  }
  const descargar = () =>
    generarImagen((canvas) =>
      canvas.toBlob((blob) => {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob)
        a.download = 'mi-diseno-bellanala.png'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 1000)
      }, 'image/png'),
    )
  // Descarga la imagen y después abre WhatsApp con el mensaje listo (la pestaña se abre ya, en el toque, para que no la bloquee el navegador).
  const hacerPedido = () => {
    const chat = window.open('', '_blank')
    const url = linkChat(mensajeProbador(M.nombre.toLowerCase()))
    registrarConversionWhatsApp()
    generarImagen((canvas) =>
      canvas.toBlob((blob) => {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob)
        a.download = 'mi-diseno-bellanala.png'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 1000)
        // un momento para que arranque la descarga antes de ir a WhatsApp
        setTimeout(() => { if (chat) chat.location.href = url; else window.location.href = url }, 700)
      }, 'image/png'),
    )
  }
  const verResultado = () => generarImagen((canvas) => setResultado(canvas.toDataURL('image/png')))
  useEffect(() => {
    if (!resultado) return undefined
    const cerrar = (e) => { if (e.key === 'Escape') setResultado(null) }
    window.addEventListener('keydown', cerrar)
    return () => window.removeEventListener('keydown', cerrar)
  }, [resultado])

  // Tamaño real de cada foto dentro de la zona de estampado (conserva la proporción).
  // Tamaño máximo: la foto cubre toda la prenda (la "caja" es el rectángulo que la contiene).
  const escalaMax = (d) => {
    const ajuste = Math.min(M.zona.ancho / d.nw, M.zona.alto / d.nh)
    return Math.max(1, Math.max(M.caja.ancho / d.nw, M.caja.alto / d.nh) / ajuste)
  }
  const cambiarTamano = (d, valor) => {
    const escala = Math.min(valor, escalaMax(d))
    // al llegar al máximo la foto se centra en toda la prenda, para que la cubra entera
    if (escala >= escalaMax(d) - 0.005) cambiar(d.id, { escala, x: M.caja.cx - M.zona.cx, y: M.caja.cy - M.zona.cy })
    else cambiar(d.id, { escala })
  }
  const medidas = (d) => {
    const k = Math.min(M.zona.ancho / d.nw, M.zona.alto / d.nh) * d.escala
    const w = d.nw * k
    const h = d.nh * k
    return { w, h, x: M.zona.cx - w / 2 + d.x, y: M.zona.cy - h / 2 + d.y }
  }

  return (
    <div className="probador">
      <div className="probador__col">
      <div ref={marcoRef} className="probador__marco" style={flotante && altoMarco ? { height: altoMarco } : undefined}>
      <div className={`probador__vista ${flotante ? 'probador__vista--flotante' : ''}`.trim()} onClick={flotante ? subirALaMuestra : undefined}>
        <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${ANCHO} ${ALTO}`} width={ANCHO} height={ALTO} role="img" aria-label="Vista previa de tu diseño sobre la remera">
          <defs>
            <PatronTextura id="tx-remera" textura={remera.textura} color={remera.colorTextura} />
            <clipPath id="forma-remera"><path d={M.forma} clipRule="evenodd" /></clipPath>
            {telaImg && (
              <pattern id="tela" width={LADO_TELA} height={LADO_TELA} patternUnits="userSpaceOnUse">
                <image href={telaImg} width={LADO_TELA} height={LADO_TELA} />
              </pattern>
            )}
          </defs>

          {/* Fondo: blanco liso o una imagen que cubre todo el cuadro */}
          <rect width={ANCHO} height={ALTO} fill="#fff" />
          {fondoImg && <image href={fondoImg} width={ANCHO} height={ALTO} preserveAspectRatio="xMidYMid slice" />}

          <g ref={grupoRef} transform={fondoId === 'blanco' ? undefined : `translate(${ANCHO / 2} ${ALTO / 2}) scale(${ESCALA_CON_FONDO}) translate(${-ANCHO / 2} ${-ALTO / 2 - 10})`}>
          <ellipse cx={ANCHO / 2} cy="613" rx="175" ry="14" fill="#000" opacity=".1" />

          {/* Remera: todo va en un mismo grupo para que las capas se mezclen entre sí */}
          <g clipPath="url(#forma-remera)">
            <rect width={ANCHO} height={ALTO} fill={remera.color} />
            <rect width={ANCHO} height={ALTO} fill="url(#tx-remera)" />
            {disenos.map((d) => {
              const m = medidas(d)
              return (
                <image
                  key={d.id}
                  href={d.src}
                  x={m.x}
                  y={m.y}
                  width={m.w}
                  height={m.h}
                  className="probador__foto"
                  transform={`rotate(${d.giro ?? 0} ${m.x + m.w / 2} ${m.y + m.h / 2})`}
                  onPointerDown={(e) => empezar(e, d)}
                  onPointerMove={mover}
                  onPointerUp={soltar}
                  onPointerCancel={soltar}
                />
              )
            })}
            {/* Trama de la tela: se mezcla con el color y con las fotos, como si estuvieran estampadas */}
            {telaImg && <rect width={ANCHO} height={ALTO} fill="url(#tela)" style={{ mixBlendMode: 'overlay' }} opacity=".7" pointerEvents="none" />}
            {/* Pliegues y sombras tomados de la foto de la remera */}
            <image href={M.sombras} width={ANCHO} height={ALTO} style={{ mixBlendMode: 'multiply' }} pointerEvents="none" />
            {/* Abertura del cuello, apenas más oscura */}
            {M.cuello && <path d={M.cuello} fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="3" strokeLinecap="round" pointerEvents="none" />}
          </g>
          <path d={M.forma} fillRule="evenodd" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="2" pointerEvents="none" />
          {actual && (() => {
            const m = medidas(actual)
            return <rect className="probador__sel" transform={`rotate(${actual.giro ?? 0} ${m.x + m.w / 2} ${m.y + m.h / 2})`} x={m.x} y={m.y} width={m.w} height={m.h} fill="none" stroke="#2f4267" strokeWidth="2" strokeDasharray="6 4" pointerEvents="none" />
          })()}
          </g>
        </svg>
        <button type="button" className="probador__expandir" onClick={verResultado} aria-label="Ver resultado final" title="Ver resultado final">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
          </svg>
        </button>
        {disenos.length === 0 && <p className="probador__ayuda">Subí una o más fotos o logos para ver cómo quedan.</p>}
      </div>
      </div>
      <div className="probador__acciones">
        <Button color="dark" onClick={descargar}>Descargar imagen</Button>
        <Button color="pink" onClick={hacerPedido}>Hacer pedido</Button>
      </div>
      {resultado && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Resultado final" onClick={() => setResultado(null)}>
          <button type="button" className="lightbox__cerrar" onClick={() => setResultado(null)} aria-label="Cerrar">×</button>
          <img className="lightbox__img" src={resultado} alt="Resultado final de tu diseño" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
      </div>

      <div className="probador__panel">
        <div className="probador__modelos" role="group" aria-label="Elegí sobre qué probar tu diseño">
          {Object.entries(MODELOS).map(([id, mo]) => (
            <Button key={id} color={modelo === id ? 'dark' : 'white'} aria-pressed={modelo === id} onClick={() => setModelo(id)}>{mo.nombre}</Button>
          ))}
        </div>
        <label className="probador__subir">
          <span className="btn btn--vivid">{disenos.length ? 'Agregar más fotos' : 'Subir fotos'}</span>
          <input type="file" accept="image/*" multiple onChange={elegirFotos} />
        </label>
        <p className="probador__nota">Tus fotos no se suben a ningún servidor: se quedan en tu computadora.</p>
        {error && <p className="probador__error" role="alert">{error}</p>}

        {disenos.length > 0 && (
          <fieldset className="probador__grupo">
            <legend>Tus fotos ({disenos.length})</legend>
            <ul className="probador__lista">
              {disenos.map((d, i) => (
                <li key={d.id} className={`probador__item ${d.id === sel ? 'probador__item--activo' : ''}`.trim()}>
                  <button type="button" className="probador__elegir" onClick={() => setSel(d.id)} aria-pressed={d.id === sel}>
                    <img src={d.src} alt="" />
                    <span>{d.nombre || `Foto ${i + 1}`}</span>
                  </button>
                  <button type="button" className="probador__quitar" onClick={() => quitar(d.id)} aria-label={`Quitar ${d.nombre || `foto ${i + 1}`}`}>×</button>
                </li>
              ))}
            </ul>
            {actual && (
              <>
                <label className="probador__campo">
                  <span>Tamaño ({Math.round(Math.min(actual.escala, escalaMax(actual)) * 100)}%)</span>
                  <input type="range" min="0.2" max={escalaMax(actual)} step="0.01" value={Math.min(actual.escala, escalaMax(actual))} onChange={(e) => cambiarTamano(actual, Number(e.target.value))} />
                </label>
                <label className="probador__campo">
                  <span>Girar ({Math.round(actual.giro ?? 0)}°)</span>
                  <input type="range" min="-180" max="180" step="1" value={actual.giro ?? 0} onChange={(e) => cambiar(actual.id, { giro: Number(e.target.value) })} />
                </label>
                <div className="probador__modelos">
                  <Button size="sm" color="white" onClick={() => cambiar(actual.id, { giro: (((actual.giro ?? 0) - 90 + 540) % 360) - 180 })}>↺ 90°</Button>
                  <Button size="sm" color="white" onClick={() => cambiar(actual.id, { giro: (((actual.giro ?? 0) + 90 + 540) % 360) - 180 })}>↻ 90°</Button>
                </div>
                <p className="probador__nota">Arrastrá una foto sobre la remera para moverla.</p>
                <Button size="sm" onClick={() => cambiar(actual.id, { x: 0, y: 0, escala: 1, giro: 0 })}>Centrar</Button>
              </>
            )}
          </fieldset>
        )}

        <label className="probador__campo">
          <span>Tela</span>
          <select value={tela} onChange={(e) => setTela(e.target.value)}>
            {TELAS.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
          </select>
        </label>
        <Selector titulo={`Color de la ${M.nombre.toLowerCase()}`} valor={remera} onChange={setRemera} mostrarColores={mostrarColores} />
        <fieldset className="probador__grupo">
          <legend>Fondo</legend>
          <label className="probador__campo">
            <span>Imagen</span>
            <select value={fondoId} onChange={(e) => setFondoId(e.target.value)}>
              {FONDOS.map((f) => <option key={f.id} value={f.id}>{f.nombre}</option>)}
            </select>
          </label>
          {fondoId === 'propio' && (
            <label className="probador__subir">
              <span className="btn btn--pink btn--sm">{fondoPropio ? 'Cambiar mi fondo' : 'Elegir imagen'}</span>
              <input type="file" accept="image/*" onChange={elegirFondo} />
            </label>
          )}
        </fieldset>
      </div>
    </div>
  )
}
