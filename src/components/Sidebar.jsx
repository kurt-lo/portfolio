import { useEffect, useState } from 'react'
import { nav, profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import ThemeSwitch from './ThemeSwitch'

const ids = nav.map((item) => item.id)

const NavList = ({ active, onSelect }) => (
  <ul className="flex flex-col gap-1 font-mono text-sm">
    {nav.map((item) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          onClick={onSelect}
          aria-current={active === item.id ? 'true' : undefined}
          className={`block px-2 py-1.5 ${
            active === item.id ? 'text-heading' : 'text-muted hover:text-heading'
          }`}
        >
          <span aria-hidden="true" className={active === item.id ? 'text-heading' : 'text-transparent'}>
            {'> '}
          </span>
          {item.label}
        </a>
      </li>
    ))}
  </ul>
)

const Sidebar = () => {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col justify-between border-r border-line p-8 lg:flex">
        <div className="flex flex-col gap-10">
          <a href="#home" className="font-mono text-lg font-bold text-heading">
            {profile.shortName}
          </a>
          <nav aria-label="Primary">
            <NavList active={active} />
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <ThemeSwitch />
          <a href={`mailto:${profile.links.email}`} className="break-all font-mono text-xs text-muted hover:text-heading">
            {profile.links.email}
          </a>
        </div>
      </aside>

      {/* Below 1024px: top bar with a menu button */}
      <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-6 py-3">
          <a href="#home" className="font-mono text-sm font-bold text-heading">
            {profile.shortName}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="rounded border border-line px-3 py-1 font-mono text-xs text-heading"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="flex flex-col gap-4 border-t border-line px-6 py-4">
            <nav aria-label="Primary">
              <NavList active={active} onSelect={() => setOpen(false)} />
            </nav>
            <ThemeSwitch />
          </div>
        )}
      </header>
    </>
  )
}

export default Sidebar
