// Decorative, number-free marketing visuals used on the rotating hero ring.
// (Illustrative graphics only — they do not represent real results.)
import Icon from './Icon'

const Spark = ({ d, id }) => (
  <svg viewBox="0 0 120 44" className="h-11 w-full" aria-hidden="true">
    <defs>
      <linearGradient id={`g${id}`} x1="0" x2="1"><stop offset="0" stopColor="#2f8bff" /><stop offset="1" stopColor="#a58bff" /></linearGradient>
      <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8bff" stopOpacity=".35" /><stop offset="1" stopColor="#2f8bff" stopOpacity="0" /></linearGradient>
    </defs>
    <path d={`${d} L120 44 L0 44 Z`} fill={`url(#f${id})`} />
    <path d={d} fill="none" stroke={`url(#g${id})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Bars = () => (
  <div className="flex h-11 items-end gap-1.5" aria-hidden="true">
    {[30, 46, 38, 62, 54, 80, 96].map((h, i) => (
      <span key={i} className="w-full rounded-t-[3px]" style={{ height: `${h}%`, background: `linear-gradient(to top, #2f8bff, ${i > 4 ? '#a58bff' : '#5cc8ff'})`, opacity: 0.55 + i * 0.07 }} />
    ))}
  </div>
)

const Grid = () => (
  <div className="grid h-11 grid-cols-6 gap-1.5" aria-hidden="true">
    {Array.from({ length: 12 }).map((_, i) => (
      <span key={i} className="rounded-[5px]" style={{ background: i % 5 === 0 ? 'linear-gradient(135deg,#2f8bff,#a58bff)' : 'rgba(255,255,255,.09)' }} />
    ))}
  </div>
)

const Flow = () => (
  <svg viewBox="0 0 120 44" className="h-11 w-full" aria-hidden="true">
    <g fill="none" stroke="#5cc8ff" strokeOpacity=".7" strokeWidth="1.5">
      <path d="M22 22h22M64 22h12M76 22l14-12M76 22l14 12" />
    </g>
    {[[14, 22], [54, 22], [100, 10], [100, 34]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="7.5" fill="#0d1220" stroke={i === 1 ? '#a58bff' : '#2f8bff'} strokeWidth="1.8" />
    ))}
  </svg>
)

const Donut = () => (
  <svg viewBox="0 0 120 44" className="h-11 w-full" aria-hidden="true">
    <circle cx="60" cy="22" r="15" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="7" />
    <circle cx="60" cy="22" r="15" fill="none" stroke="#2f8bff" strokeWidth="7" strokeDasharray="52 100" strokeLinecap="round" transform="rotate(-90 60 22)" />
    <circle cx="60" cy="22" r="15" fill="none" stroke="#a58bff" strokeWidth="7" strokeDasharray="20 100" strokeDashoffset="-58" strokeLinecap="round" transform="rotate(-90 60 22)" />
  </svg>
)

export const ringItems = [
  { label: 'Meta Ads', icon: 'megaphone', visual: <Spark id="a" d="M0 36 L20 30 L40 33 L62 18 L84 22 L120 5" /> },
  { label: 'Google Ads', icon: 'google', visual: <Bars /> },
  { label: 'SEO', icon: 'search', visual: <Spark id="b" d="M0 38 L25 28 L45 30 L70 14 L95 16 L120 4" /> },
  { label: 'Social Media', icon: 'share', visual: <Grid /> },
  { label: 'Automation', icon: 'bolt', visual: <Flow /> },
  { label: 'Analytics', icon: 'chart', visual: <Donut /> },
]

export function RingCard({ item }) {
  return (
    <div className="glass w-[8.4rem] rounded-2xl p-3 sm:w-40 sm:p-3.5">
      <div className="mb-2 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-wider text-white/80 sm:text-xs">
        <span className="grid h-6 w-6 place-items-center rounded-lg bg-gradient-to-br from-volt/80 to-iris/80 text-white"><Icon name={item.icon} className="h-3.5 w-3.5" /></span>
        {item.label}
      </div>
      {item.visual}
    </div>
  )
}
