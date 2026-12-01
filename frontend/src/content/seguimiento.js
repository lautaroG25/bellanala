import { SITE } from '../config/site.js'

// Avisa a Google Ads que alguien hizo clic para escribir por WhatsApp (conversión "Clic en WhatsApp").
// La etiqueta de Google se carga en index.html. Si el navegador la bloquea, no pasa nada: el chat se abre igual.
// En desarrollo (npm run dev) no se envía nada a Google: solo se muestra un aviso en la consola.
export function registrarConversionWhatsApp() {
  if (import.meta.env.DEV) {
    console.info('[seguimiento] conversión "Clic en WhatsApp" (en desarrollo no se envía a Google)')
    return
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', { send_to: SITE.conversionWhatsApp })
  }
}
