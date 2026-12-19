// Renders a link only when its URL exists, so there are never dead or placeholder buttons.
const ProjectLinks = ({ title, code, live, demo }) => {
  const links = [
    { label: 'Code', href: code },
    { label: 'Live', href: live },
    { label: 'Demo', href: demo },
  ].filter((link) => link.href)

  if (links.length === 0) return null

  return (
    <ul className="flex flex-wrap gap-4 font-mono text-sm">
      {links.map((link) => (
        <li key={link.label}>
          <a
            className="link"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} for ${title} (opens in a new tab)`}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default ProjectLinks
