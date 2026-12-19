import Section from './Section'
import { experience } from '../data/profile'

const Summary = ({ item }) => (
  <>
    <span className="w-14 shrink-0 font-mono text-sm text-muted">{item.year}</span>
    <span className="min-w-0 flex-1">
      <span className="block font-bold text-heading">{item.role}</span>
      <span className="block font-mono text-xs text-muted">{item.dates}</span>
    </span>
    <span className="hidden text-right text-sm sm:block">{item.company}</span>
  </>
)

const Experience = () => (
  <Section id="experience" number="02" title="experience">
    <ul className="border-b border-line">
      {experience.map((item) => (
        <li key={item.id} className="border-t border-line">
          {item.bullets.length > 0 ? (
            <details open={item.open} className="group">
              <summary className="flex cursor-pointer list-none items-start gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <Summary item={item} />
                <span aria-hidden="true" className="font-mono text-muted group-open:rotate-90">&gt;</span>
              </summary>
              <p className="pb-2 text-sm sm:hidden">{item.company}</p>
              <ul className="space-y-3 pb-6 pl-0 text-sm sm:pl-[4.5rem]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span aria-hidden="true" className="text-muted">–</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </details>
          ) : (
            <div className="flex items-start gap-4 py-4">
              <Summary item={item} />
              <span aria-hidden="true" className="invisible font-mono">&gt;</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

export default Experience
