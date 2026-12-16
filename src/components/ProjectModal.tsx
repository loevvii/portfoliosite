import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { PreviewImage } from './PreviewImage'
import type { Project } from '../data/projects'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [project, onClose])

  if (!project) return null

  const hasLiveUrl = Boolean(project.liveUrl.trim())

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/70"
      />

      <div className="relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[11px] uppercase tracking-wider text-dim">{project.id}</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="link cursor-pointer text-xs"
          >
            [ close ]
          </button>
        </div>

        <div className="h-44 overflow-hidden border-b border-line bg-page sm:h-56">
          <PreviewImage
            key={project.image}
            src={project.image}
            alt={`${project.name} website preview`}
            name={project.name}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="project-modal-title" className="text-lg font-bold text-fg">
              {project.name}
            </h2>
            <span className="text-xs text-dim">{project.status}</span>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-muted">{project.summary}</p>

          {project.features.length > 0 && (
            <section aria-labelledby="project-features-heading">
              <h3
                id="project-features-heading"
                className="mt-5 text-xs font-bold uppercase tracking-wider text-dim"
              >
                Highlights
              </h3>
              <ul className="mt-2 space-y-1 text-[13px] leading-relaxed text-muted">
                {project.features.map((feature) => (
                  <li key={feature}>- {feature}</li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="project-stack-heading">
            <h3
              id="project-stack-heading"
              className="mt-5 text-xs font-bold uppercase tracking-wider text-dim"
            >
              Tech
            </h3>
            <p className="mt-2 text-[13px] text-muted">
              {project.tech.length > 0 ? project.tech.join(' · ') : 'Stack to be configured'}
            </p>
          </section>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-line pt-4 text-[13px]">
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
              <span className="cursor-default text-dim">Live site (not configured)</span>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
