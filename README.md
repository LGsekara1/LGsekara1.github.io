# Lakindu Gunasekara’s portfolio

Astro builds the homepage and six project pages as static HTML for GitHub Pages.
The output keeps the original `.html` addresses and `media/` paths.

## Local development

Use Node 24 and npm. The project also installs a local Node 24 runtime for npm scripts.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Start the development server |
| `npm run check` | Check Astro templates and TypeScript |
| `npm run build` | Generate the static site in `dist/` |
| `npm run preview` | Serve the last production build |

## Editing the portfolio

- Edit `src/data/projects.ts` to update the featured cards. Array order controls the homepage order. Only ongoing projects appear in Currently Working On.
- GRIP uses the final entry in its phase list as the current phase while its status is ongoing. Mark the project completed to finish the roadmap and remove it from current work.
- Edit individual project pages in `src/pages/`. For a new project, match the page filename to the card slug, e.g. `robotnik-project.astro` and `robotnik-project`.
- Put images in `public/media/`. Use `media/...` in image URLs, preserving filename case.
- Shared navigation, page structure and embeds live in `src/layouts/` and `src/components/`. Site styles live in `src/styles/styles.css`. Tailwind utilities use the `tw:` prefix to avoid collisions.
- The skills graph uses `src/scripts/skills-graph.js`. Local builds use the curated projects by default. Set `GITHUB_REPOSITORY_OWNER` to enable the public repository catalog at build time.

## Publishing

The Pages workflow checks pull requests and deploys builds from `main`. The hourly job refreshes the repository catalog and skips deployment when the generated homepage matches the public site. Keep the Pages publishing source set to GitHub Actions.
