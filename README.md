# Portfolio

A plain, single-screen developer portfolio in a dark monospace style, built with **React + TypeScript**, **Vite**, and **Tailwind CSS**.

- **Left panel:** profile, education, skills, and links.
- **Right panel:** project grid with screenshot previews, plain links, and a details modal.

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build locally
npm run typecheck  # TypeScript check only
npm run lint       # oxlint
```

## Customizing

All content lives in two files — no component edits required.

### Personal profile — `src/data/profile.ts`

| Field | What it controls |
| --- | --- |
| `name`, `title`, `intro` | Identity block in the left panel |
| `avatarUrl` | Photo path/URL; leave empty to omit the avatar |
| `education` | Degree, school, years |
| `skills` | Skill groups (rendered as plain text lines) |
| `socials` | GitHub / Email links (empty = dimmed "not configured" text) |

### Projects — `src/data/projects.ts`

Each project entry supports:

```ts
{
  id: 'my-project',
  name: 'My Project',
  description: 'Short text shown on the card.',
  summary: 'Longer text shown in the details modal.',
  features: ['Feature one', 'Feature two'],
  tech: ['React', 'TypeScript'],
  status: 'Completed' | 'In Development' | 'Planned',
  image: '/images/projects/my-project.png',
  liveUrl: 'https://…',
}
```

- Add or remove entries in the `projects` array to change the grid.
- Leave `liveUrl` empty if a link isn't ready — the UI shows dimmed text instead of a broken link.
- Leave `tech` empty to show "Stack to be configured".
- Screenshots: drop an image into `public/images/projects/` and update `image`.
  The included files are placeholder SVG mockups in `public/images/projects/`;
  replace them with real screenshots (`atelier-lilivm.png`, `virtual-journal.png`,
  `linkforge.png`, …) and update the paths. A missing or broken image falls back
  to a plain placeholder automatically.

### Theme — `src/index.css`

Colors and the monospace font are defined as tokens at the top of the file
(`--color-page`, `--color-panel`, `--color-line`, `--color-link`, etc.).

## Project structure

```
src/
  components/
    ProfilePanel.tsx   # Left column: identity, education, skills, links
    SkillList.tsx
    SocialLinks.tsx
    ProjectGrid.tsx    # Responsive grid + empty state
    ProjectCard.tsx    # Screenshot, name, status, tech, links
    ProjectModal.tsx   # Details dialog (Esc / backdrop to close)
    PreviewImage.tsx   # Image with plain fallback
  data/
    profile.ts
    projects.ts
  App.tsx
  main.tsx
  index.css            # Tailwind v4 theme, font, base styles
public/
  images/projects/     # Project preview images
```

## Deployment

### GitHub Pages

This repo includes `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages on every push to `main`.

- **Live URL:** `https://loevvii.github.io/portfoliosite/`
- **First-time setup:** push to `main`, then make sure **Settings → Pages → Source**
  is set to **GitHub Actions** (the workflow also attempts to enable it).
- Vite's base path is set to `/portfoliosite/` automatically when building in
  GitHub Actions (see `vite.config.ts`). If you rename the repository, update
  that base path to match the new name.

### Render Static Site

To deploy as a Render Static Site instead, connect the repository as a Static
Site and use:

- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`
- **Node version:** `22.12.0` or newer

Or deploy the included `render.yaml` Blueprint. The app is a single static page
with no backend, environment variables, or database required.
