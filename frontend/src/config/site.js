// Datos generales del sitio. Es lo único que hay que tocar para cambiar el chat, la moneda, etc.
export const SITE = {
  nombre: 'Bellanala',
  duena: 'Paula',
  // WhatsApp de la dueña: código de país + código de área + número, todo junto, sin "+" ni espacios.
  // Ej. Argentina (celular): 54 9 11 1234 5678  ->  '5491112345678'
  whatsapp: '5491141596560',
  telefono: '11 4159-6560',
  email: 'ariadnabelengonzalez3@gmail.com',
  instagram: '@bellanala__',
  moneda: 'ARS',
  // Conversión de Google Ads "Clic en WhatsApp" (ID de la etiqueta / etiqueta de conversión).
  conversionWhatsApp: 'AW-18606498372/eiYACJj5icMdEMTEoqhF',
  // Decoración navideña del logo (luces y arbolito). Poné false después de las fiestas.
  navidad: true,
  // Franja azul de arriba. Para quitarla, dejá el texto vacío ('').
  aviso: '', // franja de aviso arriba de todo; vacío = no se muestra (antes: "Regalos de fin de año: confirmá tu pedido antes del 18 de diciembre")
  productosEnInicio: 8, // cuántos productos se muestran en el inicio antes del botón "ver más"
}

// Colores pastel que se van rotando en botones y tarjetas (coinciden con las variables de global.css).
export const COLORES = ['pink', 'blue', 'yellow', 'mint']
