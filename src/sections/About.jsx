import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { asset } from '../utils'
import { site, about } from '../data/site'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHead eyebrow="About" title="The person behind the brand." />
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-md" data-reveal>
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-volt/30 via-transparent to-iris/30 blur-2xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] pt-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(47,139,255,.35),transparent_65%)]" />
              <img src={asset('zaidm4.webp')} alt={`${site.fullName}, known professionally as ${site.nickname}`} width="800" height="1000" loading="lazy" decoding="async" className="relative mx-auto w-[82%]" style={{ WebkitMaskImage: 'linear-gradient(to bottom,#000 80%,transparent)', maskImage: 'linear-gradient(to bottom,#000 80%,transparent)' }} />
              <div className="relative -mt-16 bg-gradient-to-t from-ink via-ink/90 to-transparent p-6 pt-16">
                <p className="font-display text-3xl font-extrabold tracking-[0.12em] text-white">{site.nickname}</p>
                <p className="mt-1 text-white/70">{site.fullName}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-white/50"><Icon name="pin" className="h-4 w-4 text-volt2" />{site.location}</p>
              </div>
            </div>
            <div className="glass absolute -right-3 top-8 hidden rounded-2xl px-4 py-3 text-xs sm:block" data-float>
              <span className="block text-[0.6rem] uppercase tracking-[0.2em] text-white/40">Also known as</span>
              <span className="font-display text-base font-bold text-white">ZAID</span>
            </div>
          </div>

          <div>
            <div className="space-y-5 text-base leading-relaxed text-white/70 sm:text-lg" data-reveal>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>

            <div className="mt-10" data-reveal>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Digital marketing interests</h3>
              <div className="mt-4 flex flex-wrap gap-2">{about.interests.map((i) => <span key={i} className="chip">{i}</span>)}</div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass spot rounded-2xl p-6" data-reveal>
                <Icon name="compass" className="h-6 w-6 text-volt2" />
                <h3 className="mt-3 font-display text-lg font-semibold text-white">Current learning journey</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{about.journey}</p>
              </div>
              <div className="glass spot rounded-2xl p-6" data-reveal>
                <Icon name="target" className="h-6 w-6 text-volt2" />
                <h3 className="mt-3 font-display text-lg font-semibold text-white">Goals</h3>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-white/60">
                  {about.goals.map((g) => (
                    <li key={g} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-iris" />{g}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
