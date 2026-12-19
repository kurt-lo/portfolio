import { useState } from 'react'
import Section from './Section'
import { profile } from '../data/profile'

const legacyCopy = (text) => {
  const input = document.createElement('input')
  input.value = text
  document.body.appendChild(input)
  input.select()
  const done = document.execCommand('copy')
  document.body.removeChild(input)
  if (!done) throw new Error('copy failed')
}

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Clipboard API missing or blocked: fall back to the legacy copy command.
    legacyCopy(text)
  }
}

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    try {
      await copyText(profile.links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Section id="contact" number="05" title="contact">
      <h3 className="mb-4 text-2xl font-bold text-heading">Get in touch</h3>
      <div className="flex flex-wrap items-center gap-3">
        <a className="link font-mono" href={`mailto:${profile.links.email}`}>
          {profile.links.email}
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="rounded border border-line px-3 py-1 font-mono text-xs text-heading hover:border-heading"
        >
          Copy email
        </button>
        <span role="status" aria-live="polite" className="font-mono text-xs text-muted">
          {copied ? 'Copied' : ''}
        </span>
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
        <li><a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
      </ul>
      {profile.location && <p className="mt-6 font-mono text-sm text-muted">{profile.location}</p>}
    </Section>
  )
}

export default Contact
