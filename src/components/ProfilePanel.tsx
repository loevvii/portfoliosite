import { SkillList } from './SkillList'
import { SocialLinks } from './SocialLinks'
import { assetUrl } from '../lib/asset'
import type { Profile } from '../data/profile'

interface ProfilePanelProps {
  profile: Profile
}

export function ProfilePanel({ profile }: ProfilePanelProps) {
  const avatarSrc = assetUrl(profile.avatarUrl)
  const hasAvatar = Boolean(avatarSrc)

  return (
    <aside className="flex flex-col border-b border-dashed border-line lg:h-dvh lg:w-[33%] lg:max-w-[460px] lg:min-w-[320px] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0">
      <div className="flex w-full flex-1 flex-col px-5 py-6 sm:px-8 lg:px-8 lg:py-8">
        <div className="flex items-center gap-3">
          {hasAvatar && (
            <img
              src={avatarSrc}
              alt={`${profile.name} portrait`}
              className="h-14 w-14 shrink-0 border border-line object-cover"
            />
          )}
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold text-fg">{profile.name}</h1>
            <p className="mt-0.5 text-[13px] text-muted">{profile.title}</p>
          </div>
        </div>

        <p className="mt-5 max-w-[46ch] text-[13px] leading-relaxed text-muted">{profile.intro}</p>

        <hr className="my-5 border-0 border-t border-dashed border-line" />

        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="text-xs font-bold uppercase tracking-wider text-dim">
            Skills
          </h2>
          <div className="mt-2">
            <SkillList groups={profile.skills} />
          </div>
        </section>

        <div className="mt-6 lg:mt-auto lg:pt-6">
          <hr className="border-0 border-t border-dashed border-line" />

          <section aria-labelledby="socials-heading" className="mt-5">
            <h2
              id="socials-heading"
              className="text-xs font-bold uppercase tracking-wider text-dim"
            >
              Links
            </h2>
            <div className="mt-2">
              <SocialLinks links={profile.socials} />
            </div>
          </section>
        </div>
      </div>
    </aside>
  )
}
