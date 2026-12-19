const Section = ({ id, number, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16">
    <h2 id={`${id}-title`} className="mb-8 font-mono text-sm text-muted">
      {number} — {title}
    </h2>
    {children}
  </section>
)

export default Section
