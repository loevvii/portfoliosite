import type { SocialLink } from '../data/profile'

function resolveHref(link: SocialLink): string | null {
  const raw = link.url.trim()
  if (!raw) return null
  if (link.id === 'email' && !raw.startsWith('mailto:')) {
    return `mailto:${raw}`
  }
  return raw
}

interface SocialLinksProps {
  links: SocialLink[]
}

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
      {links.map((link) => {
        const href = resolveHref(link)

        return (
          <li key={link.id}>
            {href ? (
              <a
                href={href}
                target={link.id === 'email' ? undefined : '_blank'}
                rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                className="link"
              >
                {link.label}
              </a>
            ) : (
              <span
                aria-disabled="true"
                title={`Add your ${link.label} URL in src/data/profile.ts`}
                className="cursor-default text-dim"
              >
                {link.label}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
