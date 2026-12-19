export default function SectionHead({ eyebrow, title, children, center = false }) {
  return (
    <div className={`mb-12 sm:mb-16 ${center ? 'mx-auto text-center' : ''}`} data-reveal>
      <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      <h2 className="h2 mt-4 max-w-3xl" style={center ? { marginInline: 'auto' } : undefined}>{title}</h2>
      {children && <p className={`lead mt-5 ${center ? 'mx-auto' : ''}`}>{children}</p>}
    </div>
  )
}
