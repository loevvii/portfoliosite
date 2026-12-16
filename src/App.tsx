import { useCallback, useState } from 'react'
import { ProfilePanel } from './components/ProfilePanel'
import { ProjectGrid } from './components/ProjectGrid'
import { ProjectModal } from './components/ProjectModal'
import { profile } from './data/profile'
import { projects, type Project } from './data/projects'

const currentYear = new Date().getFullYear()

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const closeModal = useCallback(() => setSelectedProject(null), [])

  return (
    <div className="min-h-dvh bg-page text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1600px] flex-col lg:h-dvh lg:flex-row lg:overflow-hidden">
        <ProfilePanel profile={profile} />

        <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">
          <div className="flex w-full max-w-[1180px] flex-1 flex-col px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
            <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-dashed border-line pb-3">
              <h2 className="text-lg font-bold text-fg">Projects</h2>
              <p className="text-xs text-dim">
                {projects.length} {projects.length === 1 ? 'project' : 'projects'} · click a card for
                details
              </p>
            </header>

            <ProjectGrid projects={projects} onSelectProject={setSelectedProject} />

            <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-dashed border-line pt-3 text-xs text-dim">
              <span>
                © {currentYear} {profile.name}
              </span>
              <span>React · TypeScript · Tailwind CSS</span>
            </footer>
          </div>
        </main>
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </div>
  )
}
