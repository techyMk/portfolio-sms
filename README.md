# CFD Engineer — Portfolio

Portfolio for a Computational Fluid Dynamics engineer, designed as an
editorial engineering document: quiet, precise, report-like.
Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui.
Zero animation-library JS — all motion is CSS driven by one small
IntersectionObserver hook (~197 KB gzipped first load, fully static).

## Run

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## Make it yours (5 minutes)

1. **Content** — everything lives in [`lib/data.ts`](lib/data.ts): name, email,
   LinkedIn/GitHub URLs, deployed URL, projects, stats. No component edits needed.
2. **Images** — drop files into `public/assets/…` at the paths already referenced:
   - `public/assets/images/hero-plate.png`, `hero-cfd.png` — **already generated**
     from the repo's own fluid simulation (`node scripts/simulate-hero.js` to
     regenerate). Replace `hero-cfd.png` with your own photo if preferred and
     update the alt/caption in `lib/data.ts`.
   - `public/assets/images/about.jpg` — lab / research photo (Fig. 2)
   - `public/assets/images/lnt-project.jpg` — steel plant / piping (Fig. 3)
   - `public/assets/projects/cfd-1..3.jpg`, `design-1..2.jpg` — project figures (Figs. 4–8)
   - `public/assets/images/iitm.jpg`, `purdue.jpg` — internship labs (Figs. 9–10)

   Until a file exists, a hatched "figure pending" area renders automatically
   (see `components/effects/SmartImage.tsx`) — never a broken image.
3. **Resume** — replace the placeholder PDF at `public/assets/resume.pdf`.
4. **Project links** — add `link: "https://…"` to any project in `lib/data.ts`
   and its "View case study" link appears automatically.

## Design system

- **Palette** — graphite housing `#0e1114`, paper ink `#e9ecef`, and a
  *thermal-colormap ramp* as the accent system: amber `#f5a147` for
  interaction, the full cool→hot ramp only in instrument elements
  (the nav legend mark, hero streamline coloring).
- **Type** — Bricolage Grotesque (display), Instrument Sans (body),
  IBM Plex Mono (data, captions, labels).
- **Vernacular** — images are numbered figures ("Fig. n — caption"),
  project tooling reads as "Methods", sections are ruled like a report.
- **Signature** — the hero plates are frames from a real fluid simulation
  committed to this repo: `scripts/simulate-hero.js` runs a D2Q9
  lattice-Boltzmann simulation of vortex shedding past a cylinder
  (Re ≈ 160) and renders velocity magnitude + near-wake vorticity in the
  site's thermal ramp, encoding the PNGs itself. Not stock, not clip-art —
  computed.
- **Motion policy** — one orchestrated moment (hero draw-in), short 12px
  scroll fades, hover micro-interactions. No cursor effects, preloaders,
  parallax, tilt, or ambient loops. `prefers-reduced-motion` disables all.
  No motion library: reveals are an IntersectionObserver flipping a class;
  every transition is stylesheet CSS (see `.reveal` / `.fade-up` in
  `globals.css`), with a `<noscript>` fallback so content is never hidden.

## Architecture

```
app/
  layout.tsx        fonts, SEO, JSON-LD, noscript reveal fallback
  page.tsx          section assembly
  globals.css       Tailwind v4 tokens + utilities (meta-label, hatch, link-underline)
components/
  ui/               Button, Badge (shadcn-style)
  effects/          Streamlines, Reveal/Stagger, SmartImage
  Figure.tsx        report figure with "Fig. n" caption
  RampMark.tsx      miniature colormap legend (site mark)
  sections/         Navbar … Footer
lib/
  data.ts           single source of truth for all content
```
