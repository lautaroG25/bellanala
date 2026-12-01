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

export const mensajeFactory = mensajeCotizacion
