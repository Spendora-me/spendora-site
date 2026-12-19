export default function Eyebrow({ n, children }) {
  return (
    <span className="eyebrow">
      {n && <span className="num">{n}</span>}
      <span className="bar" />
      {children}
    </span>
  )
}
