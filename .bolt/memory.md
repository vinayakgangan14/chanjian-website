# Project memory

## Product intent & audience

- Project is a static website (single HTML page with pages and image assets) originally lacking any build tooling.
- User deploys via a pipeline expecting a standard npm/Vite build setup.
- User owns the domain `chanjianinterbuild.com` (purchased via Google; may be managed in Google Cloud / Squarespace) and intends to publish the site to it.

## Brand personality & voice

- Not yet inferred beyond the existing static page content.

## Visual design & UX direction

- Static HTML site; no framework or styling system established yet.
- `.gitignore` expects Vite conventions (dist, node_modules).

## Decisions, constraints & rationale

- Fixed deployment failure (missing package.json) by scaffolding a minimal Vite project around the existing static pages/images; verified production build succeeds.
- Rationale: lock file was empty and gitignore signaled Vite, so Vite was the intended setup.
- Domain connection flow provided: publish in Bolt first (custom domains require a paid Bolt plan), then connect `chanjianinterbuild.com` via **All project settings → Domains & Hosting**, and set DNS at the registrar: CNAME for `www` → `site-dns.bolt.host`, plus ALIAS/ANAME/A-record fallback for root. SSL is issued automatically after connection; DNS propagation up to ~24h.

## Open questions & assumptions

- Assumption: Vite is the correct build tool for this project.
- Unknown: whether the user has a paid Bolt plan (required for custom domains).
- Unknown: whether more app features (framework, routing, interactivity) are planned beyond static pages; brand/visual direction still undefined.
- Unknown: whether domain DNS records have been added and verified yet.