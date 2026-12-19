import { useMemo, useState } from 'react'
import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { asset } from '../utils'
import { spotlight } from '../hooks/useSpotlight'
import { projects, projectCategories } from '../data/projects'

// Generated abstract artwork for placeholders (clearly not real work).
function PlaceholderArt({ index }) {
  const hue = [212, 262, 198, 240, 280, 225, 250, 205][index % 8]
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 14%), hsl(${hue + 40} 60% 10%))` }} aria-hidden="true">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl" style={{ background: `hsl(${hue} 90% 55% / .35)` }} />
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full opacity-70">
        <defs><linearGradient id={`pg${index}`} x1="0" x2="1"><stop offset="0" stopColor="#2f8bff" /><stop offset="1" stopColor="#a58bff" /></linearGradient></defs>
        <g stroke="rgba(255,255,255,.06)">{[40, 80, 120, 160].map((y) => <path key={y} d={`M0 ${y}H320`} />)}</g>
        <path d={`M0 150 C60 ${130 - index * 4}, 90 ${100 + index * 3}, 140 90 S230 ${60 - index * 2}, 320 30`} fill="none" stroke={`url(#pg${index})`} strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="rounded-full border border-dashed border-white/30 bg-black/30 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/70">Your image here</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [cat, setCat] = useState('All')
  const list = useMemo(() => (cat === 'All' ? projects : projects.filter((p) => p.category === cat)), [cat])
  const anyPlaceholder = projects.some((p) => p.placeholder)

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Projects" title="Project showcase.">
          {anyPlaceholder ? 'The cards below are clearly marked demonstration placeholders — not real clients or results. Real work will replace them as I complete it.' : 'Selected learning projects and creative work.'}
        </SectionHead>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category" data-reveal>
          {['All', ...projectCategories].map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${cat === c ? 'border-transparent bg-gradient-to-r from-volt to-iris text-white shadow-glow' : 'border-white/10 bg-white/[0.04] text-white/65 hover:border-volt/50 hover:text-white'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-live="polite">
          {list.map((p) => {
            const idx = projects.indexOf(p)
            return (
              <article key={p.id} {...spotlight} className="glass spot group flex flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-1 hover:border-volt/40">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {p.image ? <img src={asset(p.image)} alt={p.title} loading="lazy" decoding="async" width="640" height="400" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <PlaceholderArt index={idx} />}
                  {p.placeholder && <span className="badge badge-warn absolute left-3 top-3 backdrop-blur">Demo placeholder</span>}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-volt2">{p.category}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">{p.tools.map((t) => <li key={t} className="chip !py-0.5 !text-[0.68rem]">{t}</li>)}</ul>
                  <div className="mt-auto pt-5">
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-volt2 transition hover:text-white">View project<Icon name="external" className="h-4 w-4" /></a>
                    ) : (
                      <span className="text-xs text-white/35">Project link: coming soon</span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
