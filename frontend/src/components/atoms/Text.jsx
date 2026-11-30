export default function Text({ muted = false, className = '', children }) {
  return <p className={`text ${muted ? 'text--muted' : ''} ${className}`.trim()}>{children}</p>
}
