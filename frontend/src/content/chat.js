import { SITE } from '../config/site.js'

// Abre el chat de WhatsApp con la dueña y el mensaje ya escrito.
export const linkChat = (mensaje) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensaje)}`

// "Hola Paula, me gustó Tote bag Lunar (talla M). ¿Haces envíos?"
export const mensajeProducto = (nombre, talla = '') =>
  `Hola ${SITE.duena}, me gustó ${nombre}${talla ? ` (talla ${talla})` : ''}. ¿Haces envíos?`

// Mensaje del botón flotante de WhatsApp y del botón "Pedir cotización": deja listo el formulario para completar.
export const mensajeCotizacion = () =>
  `Hola ${SITE.nombre}! Les escribo desde la web.\n\nSoy:\nQué necesito:\nCantidad aprox:\nPara cuándo:`

// Pedido armado desde el probador: la imagen se descarga y la persona la adjunta en el chat.
// "modelo" es "remera" o "tote bag"; "color" es el nombre del color principal (si no hay, no se menciona).
export const mensajeProbador = (modelo, color) =>
  `Hola ${SITE.nombre}. Hice un modelo de una ${modelo}${color ? ` (color ${color.toLowerCase()})` : ''} ¿Puedo enviartelo?`

export const mensajeFactory = mensajeCotizacion
