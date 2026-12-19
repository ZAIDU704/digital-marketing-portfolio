// Resolves a file in public/assets/ so it works under the GitHub Pages sub-path.
export const asset = (name) => {
  if (!name) return ''
  if (/^(https?:)?\/\//.test(name)) return name
  return `${import.meta.env.BASE_URL}assets/${name.replace(/^\/+/, '')}`
}
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
