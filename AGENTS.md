# Repository Guidelines

## Project Structure

`index.html` mounts the React app through `src/main.tsx`. The page layout lives in `src/app/` and the viewer in `src/modules/resume/`. `ResumeViewer.tsx` loads the PDF through React-PDF and PDF.js. `renderResumePage.ts` renders each page as a 2,400 px-wide PNG so the image survives the page-flipping library’s DOM cloning.

`ResumeBook.tsx` uses `react-pageflip` for two-page spreads and `react-zoom-pan-pinch` for zoom and panning. Keep the animation layer absolutely positioned and clipped within the spread so it cannot change scroll dimensions. `src/styles.css` defines the responsive layout, including the desktop spread height of `55.1875rem` and `0.625rem` padding above and below. Radix UI icons accompany the footer controls. Replace `docs/Lucas Moura da Silva - Software Engineer.pdf` at the same path to update the résumé and its download.

`docs/` holds the résumé PDF. Keep the favicon and project logos in `public/`. The sidebar lives in `src/modules/site-menu/`. Edit `ProjectsSection/projects.json` and `ContactSection/contacts.json` to update its entries. Set each project’s `logo` to a path relative to `public/`, such as `órbita-logo.svg`.

## Local Development

Use Node.js 20.19+ on the 20.x line or 22.12+. Run these commands from the repository root.

- `npm ci` installs dependencies from the lockfile.
- `npm run dev` starts the Vite development server.
- `npm run build` checks TypeScript and writes the production site to `dist/`.
- `npm run preview` serves the built site for a local check.

Publish the contents of `dist/` when deploying the Vite site to GitHub Pages.

## Coding Style

Use two-space indentation and one React component per file. Name components and their props interfaces in PascalCase, and use American English for code identifiers. Keep résumé-specific components and logic in the résumé module. Use Tailwind utilities for layout and keep shared styles in `src/styles.css`.

## Testing

Run the build and preview at desktop and narrow widths, such as 1920 × 1080 and 320 px. Check that two pages fit side by side, the last spread handles an odd page count, and the counter and navigation buttons reflect the current spread. Hover over a page corner and turn a page while checking for unexpected scrollbars. Test zoom from 100% to 300%, pan while enlarged, and click the percentage to reset. Verify that the download opens the original PDF. The project has no automated test suite.

## Commits and Pull Requests

Use short, descriptive commit subjects. History includes `fix: typo`, `feat: updated download link`, and `Resume update`. In the pull request description, summarize what changed and what you verified locally. Link a related issue when one exists, and include a screenshot if the change affects the page layout.
