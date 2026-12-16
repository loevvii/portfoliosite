/**
 * Central profile configuration.
 * Edit the values below to personalise the portfolio — no component changes needed.
 */

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface SocialLink {
  /** Supported link types: "github" | "email" */
  id: 'github' | 'email'
  label: string
  /**
   * Leave as an empty string to show the link in an unconfigured state.
   * For "email" you can enter a plain address (e.g. "you@example.com") —
   * it will automatically be prefixed with "mailto:".
   */
  url: string
}

export interface Profile {
  name: string
  title: string
  intro: string
  /** Remote image URL or a path inside /public. Leave empty to omit the avatar. */
  avatarUrl: string
  skills: SkillGroup[]
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Louis Vinas',
  title: 'Full-Stack Developer',
  intro:
    'Enthusiastic junior web developer with a passion for innovative and challenging projects. Skilled in both frontend and backend development, with a strong foundation in React, TypeScript, and experience with Laravel.',
  avatarUrl: '/images/profile.png',

  skills: [
    { category: 'Frontend', skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { category: 'Backend', skills: ['Laravel', 'PHP'] },
    { category: 'Database', skills: ['PostgreSQL', 'MySQL'] },
    { category: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
    { category: 'Other', skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib'] },
  ],

  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/loevvii' },
    { id: 'email', label: 'Email', url: 'lhvinas112203@gmail.com' },
  ],
}
