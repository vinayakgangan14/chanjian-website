# Project memory

## Product intent & audience

- Project is a static website (single HTML page with pages and image assets) originally lacking any build tooling.
- User deploys via a pipeline expecting a standard npm/Vite build setup.

## Brand personality & voice

- Not yet inferred beyond the existing static page content.

## Visual design & UX direction

- Static HTML site; no framework or styling system established yet.
- `.gitignore` expects Vite conventions (dist, node_modules).

## Decisions, constraints & rationale

- Fixed deployment failure (missing package.json) by scaffolding a minimal Vite project around the existing static pages/images; verified production build succeeds.
- Rationale: lock file was empty and gitignore signaled Vite, so Vite was the intended setup.

## Open questions & assumptions

- Assumption: Vite is the correct build tool for this project.
- Unknown: whether more app features (framework, routing, interactivity) are planned beyond static pages; brand/visual direction still undefined.