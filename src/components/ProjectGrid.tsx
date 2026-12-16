import { ProjectCard } from './ProjectCard'
import type { Project } from '../data/projects'

interface ProjectGridProps {
  projects: Project[]
  onSelectProject: (project: Project) => void
}

export function ProjectGrid({ projects, onSelectProject }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <p className="text-[13px] text-dim">
        No projects yet. Add entries in src/data/projects.ts to populate this list.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
      ))}
    </div>
  )
}
