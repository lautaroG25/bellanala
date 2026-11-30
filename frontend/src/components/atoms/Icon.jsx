// Íconos simples (trazo + relleno pastel) usados en el inicio.
const ICONOS = {
  mug: (
    <>
      <path d="M14 20h28v20a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z" fill="#f4c6cc" />
      <path d="M42 25h5a6 6 0 0 1 0 13h-5" />
      <path d="M28 43c-5-3.500-7-6-7-8.500a3.500 3.500 0 0 1 7-1 3.500 3.500 0 0 1 7 1c0 2.500-2 5-7 8.500z" fill="#fff" />
    </>
  ),
  shirt: (
    <>
      <path d="M22 9 7 18l6 10 7-4v28h24V24l7 4 6-10-15-9c-2 4-6 6-10 6s-8-2-10-6z" fill="#f8e6a6" />
    </>
  ),
  factory: (
    <>
      <path d="M8 54V30l14 8V30l14 8V14h8v40z" fill="#c4e4ea" />
      <path d="M50 54V38h6v16" fill="#fff" />
      <path d="M40 8c3-2 6 0 4 3" />
      <rect x="18" y="44" width="6" height="6" fill="#fff" />
      <rect x="30" y="44" width="6" height="6" fill="#fff" />
    </>
  ),
  pack: (
    <>
      <path d="M32 8 52 18v24L32 56 12 42V18z" fill="#f4c6cc" />
      <path d="M12 18l20 10 20-10M32 28v28" />
    </>
  ),
  chat: (
    <>
      <path d="M12 14h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H30L18 54V44h-6a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" fill="#fff" />
    </>
  ),
}

export default function Icon({ name, size = 56, className = '' }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.500"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONOS[name]}
    </svg>
  )
}
