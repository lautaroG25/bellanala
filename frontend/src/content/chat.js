import { SITE } from '../config/site.js'

// Abre el chat de WhatsApp con la dueña y el mensaje ya escrito.
export const linkChat = (mensaje) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensaje)}`

// "Hola Paula, me gustó Tote bag Lunar (talla M). ¿Haces envíos?"
export const mensajeProducto = (nombre, talla = '') =>
  `Hola ${SITE.duena}, me gustó ${nombre}${talla ? ` (talla ${talla})` : ''}. ¿Haces envíos?`

export const mensajeFactory = () =>
  `Hola ${SITE.duena}, quiero consultar por Bellanala Factory.`
