import Section from './Section'
import ProjectLinks from './ProjectLinks'
import { featuredProject as featured, moreProjects } from '../data/profile'

const Chips = ({ items }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="chip">{item}</li>
    ))}
  </ul>
)

const Projects = () => (
  <Section id="projects" number="03" title="projects">
    <article className="rounded-lg border border-line p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-mono text-xl font-bold text-heading">{featured.title}</h3>
          <p className="font-mono text-xs text-muted">{featured.subtitle}</p>
        </div>
        <span className="rounded-full border border-accent px-3 py-1 font-mono text-xs text-accent">
          {featured.award}
        </span>
      </div>
      <ul className="my-5 space-y-3 text-sm">
        {featured.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span aria-hidden="true" className="text-muted">–</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <div className="mb-5"><Chips items={featured.stack} /></div>
      <ProjectLinks title={featured.title} code={featured.code} live={featured.live} demo={featured.demo} />
    </article>

    <h3 className="mb-4 mt-12 font-mono text-sm text-muted">More projects</h3>
    <ul className="grid gap-6 sm:grid-cols-2">
      {moreProjects.map((project) => (
        <li key={project.id} className="flex flex-col overflow-hidden rounded-lg border border-line">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="aspect-video w-full border-b border-line object-cover object-top"
          />
          <div className="flex flex-1 flex-col gap-3 p-4">
            <h4 className="font-bold text-heading">{project.title}</h4>
            <p className="text-sm">{project.description}</p>
            <Chips items={project.stack} />
            <div className="mt-auto pt-2">
              <ProjectLinks title={project.title} code={project.code} live={project.live} demo={project.demo} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

export default Projects
