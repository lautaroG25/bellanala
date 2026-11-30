export default function Heading({ level = 2, className = '', children }) {
  const Tag = `h${level}`
  return <Tag className={`heading ${className}`.trim()}>{children}</Tag>
}
