import { useState } from 'react'
import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { spotlight } from '../hooks/useSpotlight'
import { skillGroups, levels, learningInterests } from '../data/skills'

function SkillCard({ g }) {
  const [open, setOpen] = useState(false)
  const lvl = levels[g.level]
  const shown = open ? g.skills : g.skills.slice(0, 4)
  const hidden = g.skills.length - 4
  return (
    <article {...spotlight} className={`glass spot group flex flex-col rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:border-volt/40 ${g.level === 'learning' ? 'ring-1 ring-iris/40' : ''}`} data-reveal>
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-volt/90 to-iris/90 text-white shadow-glow transition group-hover:scale-110 group-hover:rotate-3"><Icon name={g.icon} className="h-6 w-6" /></span>
        <span className={`badge badge-${lvl.tone}`}>{g.badge || lvl.label}</span>
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-white">{g.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/55">{g.blurb}</p>
      {g.badge && <p className="mt-3 text-xs text-[#c4b0ff]">{lvl.label} — early stage, not claiming advanced platform expertise.</p>}
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.title} skills`}>
        {shown.map((s) => <li key={s} className="chip">{s}</li>)}
      </ul>
      {hidden > 0 && (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-4 self-start text-xs font-semibold text-volt2 transition hover:text-white">
          {open ? 'Show fewer' : `+ ${hidden} more`}
        </button>
      )}
    </article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Skills" title="A growing digital marketing skill set.">
          Honest levels, no inflated percentages — each area is labelled by where I really am today.
        </SectionHead>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{skillGroups.map((g) => <SkillCard key={g.id} g={g} />)}</div>

        <div className="mt-24">
          <SectionHead eyebrow="Beyond marketing" title="Additional learning interests.">
            Things I’m curious about on the side. The focus of this portfolio stays digital marketing.
          </SectionHead>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {learningInterests.map((l) => (
              <div key={l.title} {...spotlight} className="glass spot rounded-2xl p-5 transition hover:-translate-y-1" data-reveal>
                <Icon name={l.icon} className="h-6 w-6 text-volt2" />
                <h3 className="mt-3 font-display text-base font-semibold leading-snug text-white">{l.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50">{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
