<div align="center">
  <img src="public/brand/solvex-logo.svg" alt="Solvex" width="220" />

  <h1>Solvex</h1>
  <p><strong>Technology. Creativity. Evolution.</strong></p>
  <p>Independent Digital Solutions Company · Madrid, Spain</p>
</div>

---

## About Solvex

Solvex is an independent digital solutions company based in Madrid, Spain. We combine technology, creativity, and strategy to turn real business needs into digital products and experiences that are useful, considered, and ready to evolve.

We work with small and medium-sized businesses, local companies, entrepreneurs, and independent professionals. Our aim is to become a close, long-term technology partner: first understanding how a business works, then choosing and building the solution that fits.

### What we do

- **Web development:** landing pages, corporate websites, responsive experiences, and web integrations.
- **Custom systems:** web applications, management systems, dashboards, customer portals, and integrations or automations.
- **Digital care:** managed hosting, maintenance, technical support, monitoring, and ongoing improvements.

Marketing, content production, and digital products may be part of Solvex's longer-term vision. They are not presented here as currently available services.

### Our approach

We believe technology should adapt to people and businesses. We listen before defining a solution, build collaboratively, and stay involved after launch so the work can keep pace with the business.

**Discover. Design. Develop. Evolve.**

## This project

This repository contains Solvex's portfolio and lead-generation website. The experience is primarily in Spanish (Spain) and showcases the company's positioning, services, process, and published work.

The site features a custom 3D rendering of the official Solvex symbol, an animated hero, responsive layouts, and an interactive project explorer. Motion respects the visitor's reduced-motion preference. The 3D canvas renders on demand rather than running a permanent animation loop.

### Featured project

**HUB da Fé** is a digital platform developed by Solvex for a client. It connects a community with professionals and service providers, helping people discover services, make contact, and manage requests from one place. The portfolio includes real views of the platform's homepage, directory, and product presentation.

No results, metrics, testimonials, awards, or client details have been invented. Additional projects remain unpublished until their details and permission to show them are confirmed.

## Technology

- Next.js and React
- TypeScript
- Three.js
- CSS Modules and global CSS
- Locally hosted Space Grotesk and Inter fonts
- WebP project imagery and a precomputed 3D lighting environment

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev -- --port 3010
```

Open [http://localhost:3010](http://localhost:3010).

To build and run the production version locally:

```bash
npm run build
npm start -- --port 3010
```

## Project structure

```text
src/
  app/                  Pages, routes, metadata, and global styles
  components/           Header, hero, project explorer, contact form, and footer
  content/              Spanish copy, services, and centralized project data
  lib/                  3D scene, contact configuration, and shared utilities
public/
  brand/                Official Solvex logo assets and 3D hero resources
  projects/             Optimized, real project screenshots
```

Useful routes:

- `/` — Solvex landing page
- `/proyectos` — interactive project gallery and index
- `/proyectos/[slug]` — individual project case study

## Add a project

Project content is centralized in [`src/content/projects.ts`](src/content/projects.ts). To publish a project:

1. Add its name, category, accurate description, tags, and correct credit.
2. Add optimized images and descriptive alt text for each screen.
3. Add the project URL and case study context when verified and available.
4. Set `published: true` and place it in the desired order in the `projects` array.

The project explorer and case route use this shared data. Keep client work, founders' earlier work, in-house work, and conceptual work clearly credited. Publish only work that is approved for the portfolio.

## Contact form configuration

The contact form remains disabled until a real recipient, verified sender, email provider, and approved privacy-policy URL are configured. Copy `.env.example` to `.env.local` and supply:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend API key |
| `CONTACT_FROM` | Sender address on a verified domain |
| `CONTACT_TO` | Solvex's real business inbox |
| `CONTACT_PRIVACY_URL` | HTTPS URL for the approved privacy policy |
| `SITE_URL` | Confirmed public website URL for metadata and sitemap |

Restart the app after changing environment variables. The example address `hola@solvex.example` is reserved and cannot receive mail. Legal pages are placeholders until Solvex's actual legal information and approved documents are added. Do not enable the form or publish legal text as final before those details are ready.

The API validates submitted fields and origin, includes a honeypot and basic rate limiting, and sends through Resend over HTTPS. The in-memory rate limit is process-local; a distributed production deployment should use persistent or edge-based limiting.

## Commands

```bash
npm run dev           # Start development server
npm run build         # Create production build
npm start              # Serve production build
npm run typecheck     # Run TypeScript checks
npm test              # Run unit tests
npm run test:e2e      # Run browser tests
npm run brand:export  # Rebuild logo exports from vector sources
npm run brand:render  # Re-render the 3D hero poster and lighting
```

Browser tests use the installed Chrome on macOS by default. Set `PLAYWRIGHT_CHROME_PATH` to use another compatible browser binary.

## Brand assets

Editable Solvex SVG logos and symbols are in [`public/brand/`](public/brand/). The hero poster and interactive WebGL scene share the same official symbol geometry. The static high-resolution render is included in the initial page response and remains available when WebGL is unavailable or reduced motion is enabled.

## Before launch

- Configure a real business inbox, verified sender, privacy policy, and public domain.
- Replace pending legal pages with reviewed documents containing Solvex's real legal details.
- Confirm permission and accurate credit for every project and image.
- Add social links only when the profiles are active and confirmed.

Solvex is based in Madrid and currently focuses on web development, custom digital systems, and ongoing digital care.
