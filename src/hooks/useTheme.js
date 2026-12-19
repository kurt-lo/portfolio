import { useCallback, useEffect, useState } from 'react'

const KEY = 'theme'

const readChoice = () => {
  try {
    return localStorage.getItem(KEY) || 'system'
  } catch {
    return 'system'
  }
}

const apply = (choice) => {
  const dark =
    choice === 'dark' ||
    (choice === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', dark)
}

export function useTheme() {
  const [choice, setChoice] = useState(readChoice)

  const update = useCallback((next) => {
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Storage may be unavailable (private mode); the choice still applies for this visit.
    }
    setChoice(next)
  }, [])

  useEffect(() => {
    apply(choice)
    if (choice !== 'system') return undefined
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => apply('system')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [choice])

  return [choice, update]
}
