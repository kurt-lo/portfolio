import Section from './Section'
import { skillGroups } from '../data/profile'

const Skills = () => (
  <Section id="skills" number="04" title="skills">
    <div className="space-y-8">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <h3 className="mb-3 font-mono text-sm text-heading">{group.title}</h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="chip">{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export default Skills
