export default function SectionHead({ num, label, children }) {
  return (
    <header className="section-head">
      <p className="eyebrow">({num}) // {label}</p>
      <h2 className="section-title">{children}</h2>
    </header>
  )
}
