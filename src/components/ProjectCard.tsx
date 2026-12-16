import { PreviewImage } from './PreviewImage'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const hasLiveUrl = project.liveUrl.trim().length > 0

  return (
    <article className="group relative flex flex-col border border-line bg-panel">
      <div className="aspect-[16/10] overflow-hidden border-b border-line bg-page">
        <PreviewImage
          key={project.image}
          src={project.image}
          alt={`${project.name} website preview`}
          name={project.name}
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-[13px] font-bold text-fg group-hover:underline">{project.name}</h3>
          <span className="shrink-0 text-[11px] text-dim">{project.status}</span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-muted">{project.description}</p>

        <p className="mt-3 text-[11px] leading-relaxed text-dim">
          {project.tech.length > 0 ? project.tech.join(' · ') : 'Stack to be configured'}
        </p>

        <div className="relative z-20 mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Live site
            </a>
          ) : (
            <span
              className="cursor-default text-dim"
              title="Add the live URL in src/data/projects.ts"
            >
              Live site
            </span>
          )}
        </div>
      </div>

      {/* Stretched click target for opening the details modal */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.name}`}
        className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-link"
      />
    </article>
  )
}
