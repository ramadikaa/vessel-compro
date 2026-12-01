# Vessel Esport Arena — Copilot Instructions

## Project Overview

Build a responsive, frontend-only company profile website for Vessel Esport Arena. The audience includes gamers, esports communities, students, and university students. Follow the Viking Gaming Identity direction documented in `docs/design-system.md` and the page structure in `docs/sitemap.md`.

The repository currently uses Vue 3, Vite, and JavaScript. Keep implementation guidance consistent with the existing Vue application; do not generate React components or introduce React-only libraries.

## Technology and Architecture

- Use Vue 3 Single-File Components (`.vue`) for UI.
- Use Vite for development and production builds.
- Use JavaScript ES modules, matching the current project.
- Use Vue Router for the six-page navigation if/when routing is implemented.
- Use Tailwind CSS for utility-first styling only after its compatible Vite setup is selected and installed.
- If icons are needed, prefer a Vue-compatible library such as `lucide-vue-next`; do not use Lucide React.
- Prefer CSS transitions for simple interactions. Add a Vue-compatible motion library only when a clear requirement justifies it; do not use Framer Motion.
- Use GitHub for version control and collaboration according to the repository workflow.
- Do not assume a dependency is installed merely because it appears in an architecture document. Check `package.json` first.

## Project Constraints

- Frontend only.
- No backend, database, authentication, payment processing, or booking system unless scope is explicitly changed.
- Store editable content in static JavaScript modules under `src/data/`, separate from presentation components.
- Do not create fake APIs, fake endpoints, or backend-shaped fallbacks.
- Do not invent business facts, facilities, prices, address, opening hours, contact details, history, or service claims.
- Use `TBD` or clearly identified placeholders for unknown content, and keep placeholders out of production-facing copy.

## Brand Identity

Follow the approved Viking Gaming Identity direction:

| Token | Value |
|---|---|
| Obsidian Black | `#080A10` |
| Deep Navy | `#071638` |
| Royal Blue | `#1649B8` |
| Ice White | `#F5F5F2` |
| Viking Gold | `#F2C522` |
| Steel Gray | `#68748A` |

- Headings: Oxanium.
- Body text: Inter.
- Use a dark competitive foundation, bold sporty typography, restrained Viking ornaments/mascot, blue borders, subtle blue glow, and selective gold accents.
- Avoid excessive neon effects and generic gaming templates.
- Use the supplied transparent Vessel logo at `src/assets/logo-vessel.webp` for brand placements. The original JPEG is retained at `src/assets/logo-vessel.jpg`. Do not replace or alter brand artwork without approval; do not invent additional logo, mascot, or brand assets.
- Treat `docs/design-system.md` as the detailed visual source of truth.

## Coding Guidelines

- Build reusable **Vue** components when reuse is real and useful; do not use React patterns or JSX by default.
- Keep page composition, reusable UI, and static content in their appropriate folders.
- Use semantic HTML and accessible names, keyboard focus states, and appropriate image alt text.
- Maintain responsive layouts and respect reduced-motion preferences.
- Prefer existing project conventions and the smallest dependency set that meets requirements.
- Do not modify unrelated files. Make focused changes and preserve existing behavior.
- Do not turn recommendations in `docs/` into installed dependencies without an implementation task.

## Development Workflow

- Analyze the existing code and project structure before changing files.
- Keep tasks focused; separate design decisions from implementation of the full website.
- Explain significant architectural or behavioral changes.
- Run `npm run build` after relevant implementation changes; do not claim tests or linting ran unless those scripts exist and were run.
- Do not publish unverified content or broken asset references.
- For route changes, consider direct navigation/deep links and the hosting fallback requirement.
