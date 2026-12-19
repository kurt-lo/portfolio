import { stats } from '../data/profile'

const Stats = () => (
  <section aria-label="Highlights" className="pb-16">
    <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-bg p-4">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="font-mono text-xl font-bold text-heading">{stat.value}</dd>
          <p aria-hidden="true" className="mt-1 text-xs text-muted">{stat.label}</p>
        </div>
      ))}
    </dl>
  </section>
)

export default Stats
