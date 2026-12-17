// Remera lisa dibujada a mano, en unidades del dibujo SVG del probador (600 x 650).
// Con esta forma se recortan color, tela, fotos y sombras.
export const ANCHO = 600
export const ALTO = 650
export const REMERA = 'M205 61 C215 118 385 118 395 61 L480 91 L568 214 L510 257 L454 204 L454 569 Q454 583 440 583 L160 583 Q146 583 146 569 L146 204 L90 257 L32 214 L120 91 Z'
// Borde del cuello (se dibuja como una línea gris)
export const CUELLO = 'M205 61 C215 118 385 118 395 61'
// Zona del pecho donde se acomodan las fotos
export const ZONA = { cx: 300, cy: 340, ancho: 250, alto: 270 }
