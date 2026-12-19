import Mark from './Mark.jsx'

// Spendora split-S icon + wordmark.
export default function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Spendora home">
      <Mark size={34} />
      <span className="logo-word">spendora</span>
    </a>
  )
}
