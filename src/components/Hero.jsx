import { profile } from '../data/profile'

const Hero = () => (
  <section id="home" className="fade-in pb-12 pt-12 lg:pt-20" aria-labelledby="home-title">
    <div className="mb-8">
      {profile.heroImage ? (
        <img
          src={profile.heroImage}
          alt={profile.heroImageAlt}
          className="h-24 w-24 rounded-full border border-line object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`${profile.shortName} initials`}
          className="flex h-24 w-24 items-center justify-center rounded-full border border-line font-mono text-2xl font-bold text-heading"
        >
          {profile.initials}
        </div>
      )}
    </div>
    <p className="font-mono text-sm text-muted">Hello, I&apos;m</p>
    <h1 id="home-title" className="font-mono text-3xl font-bold text-heading sm:text-4xl">
      {profile.name}
    </h1>
    <p className="mt-1 font-mono text-xl text-heading">{profile.title}</p>
    <p className="mt-4 max-w-xl text-lg">{profile.tagline}</p>

    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
      <li><a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
      <li><a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      <li><a className="link" href={`mailto:${profile.links.email}`}>Email</a></li>
    </ul>

    <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
      <a
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded border border-heading bg-heading px-4 py-2 font-bold text-bg hover:opacity-90"
      >
        View resume
      </a>
      <a href="#contact" className="rounded border border-line px-4 py-2 text-heading hover:border-heading">
        Contact
      </a>
    </div>
  </section>
)

export default Hero
