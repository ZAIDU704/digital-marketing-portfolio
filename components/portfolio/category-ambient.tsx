'use client'

/**
 * Each category gets its own small "instrument panel" so chapters feel distinct.
 * These are illustrative interfaces only — they contain no invented results or metrics.
 */

import { motion } from 'framer-motion'
import type { CategoryVariant } from '@/lib/portfolio-data'

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
}

function PanelShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div {...reveal} className="glass overflow-hidden rounded-2xl" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="ml-2 font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </motion.div>
  )
}

function Steps({ steps, accent = 'bg-cyan' }: { steps: string[]; accent?: string }) {
  return (
    <ol className="flex flex-col gap-3">
      {steps.map((s, i) => (
        <motion.li
          key={s}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 * i, duration: 0.5 }}
          className="flex items-center gap-3 text-sm"
        >
          <span className={`size-1.5 rounded-full ${accent}`} />
          <span className="text-foreground">{s}</span>
          {i < steps.length - 1 && <span className="ml-auto h-px flex-1 bg-border" />}
        </motion.li>
      ))}
    </ol>
  )
}

function MarketingPanel() {
  const stages = ['Awareness', 'Interest', 'Enquiry', 'Conversion']
  return (
    <PanelShell title="campaign-flow">
      <div className="flex flex-col items-center gap-2">
        {stages.map((stage, i) => (
          <motion.div
            key={stage}
            initial={{ opacity: 0, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-md border border-primary/40 bg-primary/15 py-2 text-center text-xs uppercase tracking-[0.2em]"
            style={{ width: `${100 - i * 16}%` }}
          >
            {stage}
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Plan → Target → Launch → Measure → Optimise</p>
    </PanelShell>
  )
}

function DesignPanel() {
  const swatches = ['bg-primary', 'bg-cyan', 'bg-violet', 'bg-foreground', 'bg-graphite']
  return (
    <PanelShell title="artboard-01">
      <div className="flex items-end justify-between gap-4">
        <span className="font-display text-7xl font-bold leading-none tracking-tighter">Aa</span>
        <div className="flex flex-col gap-1 text-right text-xs text-muted-foreground">
          <span>Hierarchy</span>
          <span>Contrast</span>
          <span>Rhythm</span>
        </div>
      </div>
      <div className="mt-5 flex gap-2">
        {swatches.map((s, i) => (
          <motion.span
            key={s}
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * i }}
            className={`h-10 flex-1 rounded-md border border-border ${s}`}
          />
        ))}
      </div>
    </PanelShell>
  )
}

function VideoPanel() {
  const tracks = [
    { label: 'V2', blocks: [[10, 22], [48, 20]], color: 'bg-violet/60' },
    { label: 'V1', blocks: [[0, 35], [37, 30], [69, 31]], color: 'bg-primary/60' },
    { label: 'A1', blocks: [[0, 100]], color: 'bg-cyan/40' },
  ]
  return (
    <PanelShell title="timeline · sequence-01">
      <div className="relative flex flex-col gap-2">
        {tracks.map((t) => (
          <div key={t.label} className="flex items-center gap-3">
            <span className="w-6 font-mono text-[10px] text-muted-foreground">{t.label}</span>
            <div className="relative h-6 flex-1 rounded bg-secondary">
              {t.blocks.map(([left, width]) => (
                <span
                  key={left}
                  className={`absolute inset-y-0.5 rounded-sm ${t.color}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              ))}
            </div>
          </div>
        ))}
        <motion.span
          className="absolute inset-y-0 left-9 w-px bg-foreground"
          initial={{ x: 0 }}
          whileInView={{ x: 220 }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease: 'linear' }}
        />
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Cut · Pace · Colour · Sound · Story</p>
    </PanelShell>
  )
}

function WebPanel() {
  const lines = [
    '<section class="portfolio">',
    '  <h1>Hello, world</h1>',
    '</section>',
    '',
    '$ git add . && git commit -m "ship"',
    '$ git push origin main',
  ]
  return (
    <PanelShell title="index.html — github pages">
      <pre className="overflow-hidden font-mono text-xs leading-6 text-muted-foreground">
        {lines.map((line, i) => (
          <motion.code
            key={line + i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i }}
            className={`block ${line.startsWith('$') ? 'text-cyan' : ''}`}
          >
            {line || '\u00a0'}
          </motion.code>
        ))}
        <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-cyan" />
      </pre>
    </PanelShell>
  )
}

function SecurityPanel() {
  const lines = [
    ['$', 'uname -a'],
    ['$', 'ip addr show'],
    ['$', 'sudo apt update && sudo apt upgrade'],
    ['$', 'sudo ufw status'],
    ['>', 'Status: active'],
  ]
  return (
    <PanelShell title="bash — linux workstation">
      <div className="font-mono text-xs leading-6">
        {lines.map(([prompt, cmd], i) => (
          <motion.p
            key={cmd}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 * i }}
          >
            <span className={prompt === '$' ? 'text-cyan' : 'text-muted-foreground'}>{prompt} </span>
            <span className={prompt === '$' ? 'text-foreground' : 'text-muted-foreground'}>{cmd}</span>
          </motion.p>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Learning to secure and maintain systems responsibly.</p>
    </PanelShell>
  )
}

function AiPanel() {
  // Small neural graph: 3 layers of nodes with animated dashed connections
  const layers = [
    [20, 50, 80],
    [12, 37, 63, 88],
    [35, 65],
  ]
  const xs = [12, 50, 88]
  return (
    <PanelShell title="workflow · prompt → result">
      <svg viewBox="0 0 100 100" className="h-40 w-full">
        {layers.slice(0, -1).map((layer, li) =>
          layer.flatMap((y1) =>
            layers[li + 1].map((y2) => (
              <line
                key={`${li}-${y1}-${y2}`}
                x1={xs[li]}
                y1={y1}
                x2={xs[li + 1]}
                y2={y2}
                stroke="var(--violet)"
                strokeOpacity={0.5}
                strokeWidth={0.4}
                className="flow-line"
              />
            )),
          ),
        )}
        {layers.map((layer, li) =>
          layer.map((y) => (
            <circle key={`${li}-${y}`} cx={xs[li]} cy={y} r={3} fill="var(--background)" stroke="var(--cyan)" strokeWidth={0.8} />
          )),
        )}
      </svg>
      <Steps steps={['Prompt', 'Draft', 'Refine', 'Publish']} accent="bg-violet" />
    </PanelShell>
  )
}

function OperationsPanel() {
  const checks = ['Documents organised', 'Records entered & verified', 'Software updated', 'Hardware checked']
  return (
    <PanelShell title="workstation · daily checklist">
      <ul className="flex flex-col gap-3">
        {checks.map((c, i) => (
          <motion.li
            key={c}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i }}
            className="flex items-center gap-3 text-sm"
          >
            <span className="flex size-5 items-center justify-center rounded border border-cyan/60 text-[10px] text-cyan">
              ✓
            </span>
            {c}
          </motion.li>
        ))}
      </ul>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] text-muted-foreground">
        {['Word', 'Excel', 'PowerPoint'].map((app) => (
          <span key={app} className="rounded-md border border-border py-2">
            {app}
          </span>
        ))}
      </div>
    </PanelShell>
  )
}

export function CategoryPanel({ variant }: { variant: CategoryVariant }) {
  switch (variant) {
    case 'marketing':
      return <MarketingPanel />
    case 'design':
      return <DesignPanel />
    case 'video':
      return <VideoPanel />
    case 'web':
      return <WebPanel />
    case 'security':
      return <SecurityPanel />
    case 'ai':
      return <AiPanel />
    case 'operations':
      return <OperationsPanel />
  }
}

/** Background atmosphere per chapter — tinted light + one motif */
export function CategoryBackdrop({ variant }: { variant: CategoryVariant }) {
  const tint: Record<CategoryVariant, string> = {
    marketing: 'bg-[radial-gradient(ellipse_at_80%_20%,oklch(0.64_0.2_258/0.18),transparent_60%)]',
    design: 'bg-[radial-gradient(ellipse_at_20%_30%,oklch(0.66_0.16_295/0.16),transparent_60%)]',
    video: 'bg-[radial-gradient(ellipse_at_70%_40%,oklch(0.66_0.16_295/0.14),transparent_60%)]',
    web: 'bg-[radial-gradient(ellipse_at_20%_70%,oklch(0.82_0.13_210/0.12),transparent_60%)]',
    security: 'bg-[radial-gradient(ellipse_at_80%_30%,oklch(0.82_0.13_210/0.14),transparent_60%)]',
    ai: 'bg-[radial-gradient(ellipse_at_30%_30%,oklch(0.66_0.16_295/0.16),transparent_55%),radial-gradient(ellipse_at_80%_80%,oklch(0.82_0.13_210/0.1),transparent_55%)]',
    operations: 'bg-[radial-gradient(ellipse_at_70%_20%,oklch(0.64_0.2_258/0.12),transparent_60%)]',
  }
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute inset-0 ${tint[variant]}`} />
      {(variant === 'web' || variant === 'security' || variant === 'operations') && (
        <div className="grid-lines absolute inset-0 opacity-50 mask-[linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      )}
      {variant === 'video' && (
        <>
          <div className="film-perf absolute top-6 left-0 h-3 w-[200%] animate-marquee opacity-60" />
          <div className="film-perf absolute bottom-6 left-0 h-3 w-[200%] animate-marquee opacity-60 [animation-direction:reverse]" />
        </>
      )}
    </div>
  )
}
