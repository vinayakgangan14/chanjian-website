# Project memory

## Product intent & audience

- Static website (HTML pages + image assets) for a company, to be published on the user's domain `chanjianinterbuild.com`.
- Built with a minimal Vite setup around the original static files; production build verified.

## Brand personality & voice

- Aiming for a premium, architectural feel (elegant serif display type paired with a modern sans-serif body).

## Visual design & UX direction

- Styling done directly in the static pages (no framework or design system).
- Motion language: subtle 3D hero tilt on mouse move, staggered entrance animations, scroll-triggered fade/slide-up reveals, staggered card entrances.
- Hover polish: animated link underlines, button lift with soft shadow, image zoom, gold glow on focused form fields.
- Accessibility/performance: animations respect `prefers-reduced-motion` and are disabled on small screens.
- Social sharing: page includes its own Open Graph/Twitter preview tags and favicon; Bolt-injected preview tags were removed as they overrode the site's card.

## Decisions, constraints & rationale

- Added social metadata + favicon because missing cards caused shared links to show Bolt's default preview.
- Preview image URL points at the final domain, so the card fully renders only after the site is live on `chanjianinterbuild.com`.
- Domain flow (from earlier): publish in Bolt (custom domains need a paid Bolt plan), connect via All project settings → Domains & Hosting, set CNAME for `www` → `site-dns.bolt.host` (ALIAS/A-record fallback for root); SSL auto-issued, DNS up to ~24h.

## Open questions & assumptions

- Unknown: whether DNS records for the domain have been added/verified, and whether the user has a paid Bolt plan.
- Unknown: broader brand direction still evolving; more interactivity/features may be requested.