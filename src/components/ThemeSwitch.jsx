import { useTheme } from '../hooks/useTheme'

const options = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

const ThemeSwitch = () => {
  const [choice, setChoice] = useTheme()

  return (
    <div role="group" aria-label="Theme" className="inline-flex rounded border border-line font-mono text-xs">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={choice === option.value}
          onClick={() => setChoice(option.value)}
          className={`px-2 py-1 first:rounded-l last:rounded-r ${
            choice === option.value ? 'bg-heading text-bg' : 'text-muted hover:text-heading'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default ThemeSwitch
