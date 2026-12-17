// Texturas predefinidas para la remera y el fondo del probador.
// Cada textura es un dibujo SVG que se repite ("tile") y recibe UN color: el que elige el cliente.
// Para agregar una: sumá un objeto con id, nombre, tam [ancho, alto] y dibujo(color).
export const TEXTURAS = [
  { id: 'lisa', nombre: 'Lisa', tam: [10, 10], dibujo: () => null },
  { id: 'puntos', nombre: 'Puntos', tam: [24, 24], dibujo: (c) => <circle cx="12" cy="12" r="3.2" fill={c} /> },
  { id: 'rayas', nombre: 'Rayas', tam: [22, 22], dibujo: (c) => <rect x="0" y="0" width="9" height="22" fill={c} /> },
  {
    id: 'diagonales',
    nombre: 'Diagonales',
    tam: [16, 16],
    dibujo: (c) => <path d="M-4 4 L4 -4 M0 16 L16 0 M12 20 L20 12" stroke={c} strokeWidth="3.5" fill="none" />,
  },
  {
    id: 'cuadros',
    nombre: 'Cuadros',
    tam: [44, 44],
    dibujo: (c) => (
      <>
        <rect x="0" y="0" width="22" height="22" fill={c} />
        <rect x="22" y="22" width="22" height="22" fill={c} />
      </>
    ),
  },
  { id: 'olas', nombre: 'Olas', tam: [40, 20], dibujo: (c) => <path d="M0 10 Q10 0 20 10 T40 10" stroke={c} strokeWidth="3" fill="none" /> },
  {
    id: 'estrellas',
    nombre: 'Estrellas',
    tam: [44, 44],
    dibujo: (c) => <polygon points="22,10 25,18 33,18 27,23 29,31 22,26 15,31 17,23 11,18 19,18" fill={c} />,
  },
  {
    id: 'corazones',
    nombre: 'Corazones',
    tam: [40, 40],
    dibujo: (c) => <path d="M20 29 C8 21 10 11 16 11 C18 11 20 13 20 15 C20 13 22 11 24 11 C30 11 32 21 20 29 Z" fill={c} />,
  },
]

// Dibuja la textura como <pattern>. Usala dentro de <defs> y llamala con fill="url(#id)".
export function PatronTextura({ id, textura, color }) {
  const t = TEXTURAS.find((x) => x.id === textura) ?? TEXTURAS[0]
  return (
    <pattern id={id} width={t.tam[0]} height={t.tam[1]} patternUnits="userSpaceOnUse">
      {t.dibujo(color)}
    </pattern>
  )
}
