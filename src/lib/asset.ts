/**
 * Resolve a path from /public against Vite's configured base URL so the same
 * image paths work locally (base "/") and on GitHub Pages ("/portfoliosite/").
 */
export function assetUrl(path: string): string {
  const trimmed = path.trim()
  if (!trimmed) return ''
  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed
  }
  return `${import.meta.env.BASE_URL}${trimmed.replace(/^\/+/, '')}`
}
