
export type ProjectStatus = 'Completed' | 'In Development' | 'Planned'

export interface Project {
  id: string
  name: string
  description: string
  summary: string
  features: string[]
  tech: string[]
  status: ProjectStatus
  image: string
  liveUrl: string
}

export const projects: Project[] = [
  {
    id: 'atelier-lilivm',
    name: 'Atelier Lilivm',
    description: 'A storefront themed after my artwork.',
    summary:
      'Atelier Lilivm is a storefront themed after my artwork, built as a full-stack e-commerce site with React and TypeScript on the frontend and Laravel with PostgreSQL on the backend.',
    features: [
      'Storefront themed after original artwork',
      'Product catalog and shopping pages',
      'React + TypeScript frontend with a Laravel API',
      'PostgreSQL database',
    ],
    tech: ['React', 'TypeScript', 'Laravel', 'PostgreSQL'],
    status: 'Completed',
    image: '/images/projects/atelier-lilivm.png',
    liveUrl: 'https://atelier-lilivm.onrender.com',
  },
  {
    id: 'virtual-journal',
    name: 'Virtual Journal',
    description:
      'A virtual journal with notes, to-do lists, habit tracker, and a sketchbook.',
    summary:
      'A virtual journal with notes, to-do lists, habit tracker, and a sketchbook. Built as a full-stack web application with React and TypeScript on the frontend and Laravel with PostgreSQL on the backend.',
    features: ['Notes', 'To-do lists', 'Habit tracker', 'Sketchbook'],
    tech: ['React', 'TypeScript', 'Laravel', 'PostgreSQL'],
    status: 'In Development',
    image: '/images/projects/virtual-journal.png',
    liveUrl: 'https://online-journal-rc3g.onrender.com',
  },
  {
    id: 'grammar-heroes',
    name: 'Grammar Heroes',
    description: 'A webpage front for our thesis game project.',
    summary:
      'A webpage front for our thesis game project, Grammar Heroes.',
    features: ['Landing page for our thesis game project'],
    tech: ['React', 'TypeScript'],
    status: 'Completed',
    image: '/images/projects/grammar-heroes.png',
    liveUrl: 'https://loevvii.github.io/Grammar-Heroes-Page/',
  },
  {
    id: 'suitespot',
    name: 'SuiteSpot',
    description:
      'A barebones hotel reservation website made as a school project.',
    summary:
      'SuiteSpot is a barebones hotel reservation website made as a school project.',
    features: ['Hotel reservation website built as a school project'],
    tech: ['React', 'TypeScript'],
    status: 'Completed',
    image: '/images/projects/hotel-reservation.png',
    liveUrl: 'https://loevvii.github.io/webdev-final-clone/',
  },
]
