// Paletas de colores del probador. Los tonos salen de la carta de "Camisetas lisas" (ordenados por columnas).
// Para cambiar un color o sumar uno, editá esta lista: { nombre, hex }.
export const PALETAS = [
  {
    id: 'classic',
    nombre: 'Classic',
    colores: [
      { nombre: 'Nude', hex: '#a89784' },
      { nombre: 'Kaki arena', hex: '#ccb19c' },
      { nombre: 'Vainilla', hex: '#e7dfd5' },
      { nombre: 'Blanco', hex: '#f4f4f4' },
      { nombre: 'Jaspe claro', hex: '#c0bab8' },
      { nombre: 'Gris jaspe', hex: '#bfb8b7' },
      { nombre: 'Gris plata', hex: '#969396' },
      { nombre: 'Gris oscuro', hex: '#584c49' },
      { nombre: 'Negro cross', hex: '#666261' },
      { nombre: 'Negro', hex: '#2c252a' },
      { nombre: 'Rojo', hex: '#c12319' },
      { nombre: 'Azul marino', hex: '#1c2547' },
      { nombre: 'Verde', hex: '#078f59' },
    ],
  },
  {
    id: 'marinos',
    nombre: 'Marinos',
    colores: [
      { nombre: 'Azul medio', hex: '#a4afce' },
      { nombre: 'Agua', hex: '#8dd2de' },
      { nombre: 'Turquesa', hex: '#0898c6' },
      { nombre: 'Celeste jaspe', hex: '#7f99c5' },
      { nombre: 'Azul jaspe', hex: '#575c7b' },
      { nombre: 'Cobalto', hex: '#3f3f5e' },
      { nombre: 'Azul navy', hex: '#1c2547' },
      { nombre: 'Azul rey', hex: '#342f78' },
      { nombre: 'Petróleo', hex: '#065c86' },
      { nombre: 'Verde esmeralda', hex: '#099cab' },
    ],
  },
  {
    id: 'soleados',
    nombre: 'Soleados',
    colores: [
      { nombre: 'Mostaza', hex: '#ca7b04' },
      { nombre: 'Amarillo', hex: '#e7c62e' },
      { nombre: 'Amarillo claro', hex: '#e3c25e' },
      { nombre: 'Amarillo neón', hex: '#e1f166' },
      { nombre: 'Verde pistacho', hex: '#cbd3b1' },
      { nombre: 'Verde invierno', hex: '#98a090' },
      { nombre: 'Kiwi', hex: '#b5c875' },
      { nombre: 'Verde cali', hex: '#078f59' },
      { nombre: 'Verde militar', hex: '#3c3528' },
      { nombre: 'Verde botella', hex: '#203f3d' },
    ],
  },
  {
    id: 'bosques',
    nombre: 'Bosques',
    colores: [
      { nombre: 'Crema', hex: '#e9ceb9' },
      { nombre: 'Avellana', hex: '#ca8e58' },
      { nombre: 'Mocca', hex: '#a97b67' },
      { nombre: 'Caoba', hex: '#9d513e' },
      { nombre: 'Camel', hex: '#a34621' },
      { nombre: 'Café', hex: '#4f261a' },
      { nombre: 'Vinotinto', hex: '#801b21' },
      { nombre: 'Rojo', hex: '#c12319' },
      { nombre: 'Naranja', hex: '#ff7506' },
      { nombre: 'Naranja neón', hex: '#ffb076' },
    ],
  },
  {
    id: 'coquette',
    nombre: 'Coquette',
    colores: [
      { nombre: 'Lila', hex: '#b8a2b7' },
      { nombre: 'Púrpura', hex: '#852b62' },
      { nombre: 'Morado', hex: '#8b4382' },
      { nombre: 'Fucsia', hex: '#e73a58' },
      { nombre: 'Violeta pastel', hex: '#e58eb1' },
      { nombre: 'Rosa amaranto', hex: '#eed0d6' },
      { nombre: 'Rosa', hex: '#efcdc7' },
      { nombre: 'Rosa pastel', hex: '#f5afae' },
      { nombre: 'Rosa neón', hex: '#ffa6a4' },
    ],
  },
]

// Busca la paleta que contiene un color (para abrir el selector en la paleta correcta).
export const paletaDe = (hex) => PALETAS.find((p) => p.colores.some((c) => c.hex === hex))?.id ?? PALETAS[0].id

// Nombre del color de la lista, o null si el tono no coincide exactamente con ninguno. Se usa en el mensaje del pedido.
export const nombreColor = (hex) => {
  const color = PALETAS.flatMap((p) => p.colores).find((c) => c.hex.toLowerCase() === String(hex).toLowerCase())
  return color ? color.nombre : null
}
