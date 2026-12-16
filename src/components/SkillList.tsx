import type { SkillGroup } from '../data/profile'

interface SkillListProps {
  groups: SkillGroup[]
}

export function SkillList({ groups }: SkillListProps) {
  return (
    <div className="space-y-1 text-[13px] leading-relaxed">
      {groups.map((group) => (
        <p key={group.category}>
          <span className="text-dim">{group.category}:</span>{' '}
          <span className="text-muted">{group.skills.join(', ')}</span>
        </p>
      ))}
    </div>
  )
}
