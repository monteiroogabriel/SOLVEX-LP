# Solvex LP: projects page

**Goal:** a page at `/{es,pt,en}/proyectos` with every published project. Home keeps 4 chosen ones, and the page leads visitors to contact Solvex.

## 1. Prepare the repo
- Stash the uncommitted edits as a backup, then update `main` from `origin/main`.
- Put `AGENTS.md` in its own `docs/` branch and PR.
- Create `feature/projects-page` in this folder, with no worktree.

## 2. Design in Paper (after you tell me the limit has reset)
- Use the existing LP file with a new page, `LP – Projects`, and its tokens (or `DESIGN.md` values if it has none).
- Projects page, desktop and mobile: header, title, large lead project, two-column grid (one on mobile), contact block, footer.
- Also design the home section with its new button, and a grid example with 8+ projects.
- Include PT and EN text for review. **No page code until you approve the design.**

## 3. Build
- `projects.ts`: add `homeProjects`, the ordered list of 4. You ask me when you want it reordered.
- Home: show only those 4, plus the "Ver todos los proyectos" button. The menu still goes to this section from any page.
- Projects page: those 4 first in the same order, then the rest. The first is the large lead.
- Cards: preview video, name, category, credit and one-line summary. The whole card opens the current pop-up.
- Share links: `/es/proyectos?proyecto=sendflush` opens that project; an unknown name just shows the page.
- Old `/proyectos/[slug]` links redirect there temporarily; unpublished projects still return 404.
- Contact block: links to the home form and WhatsApp, with no second form.
- SEO: title, description and language alternates, plus sitemap entries for all three languages.
- Update `DESIGN.md`, which still describes the removed gallery.

## 4. Check and deliver
- Unit test: `homeProjects` has exactly 4 published projects with no repeats.
- Browser tests: button, menu, pop-up, share links, redirects, three languages, keyboard, reduced motion, mobile overflow and accessibility.
- Update old browser tests that conflict with the new behavior, and report any unrelated failures separately.
- Run typecheck, tests and build, then push, check the preview and open a PR to `main`. **You approve the merge.**

## Not included
- Individual case pages, filters, an admin screen, and new project content.

## Risk to check
- The current `/proyectos` redirect is permanent, so returning visitors' browsers may have saved it. I'll check its cache headers before keeping this address.
