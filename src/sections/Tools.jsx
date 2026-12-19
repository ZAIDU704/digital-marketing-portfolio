import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { spotlight } from '../hooks/useSpotlight'
import { toolGroups } from '../data/tools'

export default function Tools() {
  return (
    <section id="tools" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Toolkit" title="Tools & platforms I work and learn with.">
          A learning and working toolkit — not a list of certifications.
        </SectionHead>
        <div className="grid gap-5 lg:grid-cols-3">
          {toolGroups.map((g) => (
            <div key={g.title} className="glass rounded-3xl p-6" data-reveal>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-volt2">{g.title}</h3>
              <ul className="mt-5 space-y-3">
                {g.tools.map((t) => (
                  <li key={t.name} {...spotlight} className="spot flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition hover:border-volt/40">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-coal to-slate2 text-white shadow-inner ring-1 ring-white/10"><Icon name={t.icon} className="h-5 w-5 text-volt2" /></span>
                    <span>
                      <span className="block font-display text-[0.95rem] font-semibold text-white">{t.name}</span>
                      <span className="block text-xs text-white/45">{t.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
