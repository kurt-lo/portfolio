import Section from './Section'
import { about } from '../data/profile'

const About = () => (
  <Section id="about" number="01" title="about">
    <div className="max-w-2xl space-y-4">
      <p>{about.paragraph}</p>
      <p className="font-mono text-sm text-muted">{about.education}</p>
    </div>
  </Section>
)

export default About
