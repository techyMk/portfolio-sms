# Senthil Murugan Sakthivel: personal website

Next.js 16, React 19, TypeScript and Tailwind CSS v4. Every page is prerendered.

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## Updating content

| What | Where |
| --- | --- |
| All page text, projects, skills, certifications, links | `lib/data.ts` |
| Resume | `public/assets/resume.pdf` |
| Portrait | `public/assets/images/portrait.png` (transparent background) |

- **Resume:** resume buttons appear once the PDF exists. Restart `npm run dev` after adding it.
- **Portrait:** until `portrait.png` exists, the home page shows `hero.jpg`.
- **GitHub and YouTube:** fill in `url` under `socials`; empty links stay hidden.
- **Certificates:** fill in `url`, or `pdf` for a file in `public/`. The button then becomes active.
- **Projects:** add an entry to `projects`; its page, card and sitemap entry are created automatically.
- **Publications and presentations:** add to `research.outputs`; the section appears with the first entry.

## Contact form

The form sends through Gmail SMTP. Copy `.env.example` to `.env.local`, fill it
in, and add the same variables in Vercel (Project Settings > Environment
Variables), then redeploy. Without them the form tells visitors to email directly.

## Images

`scripts/simulate-hero.js` (Node) and `scripts/simulate_flows.py` (Python with
numpy, scipy and Pillow) generate flow images. They are illustrations, not
research results. Photos in `public/assets/stock` are free placeholders: replace one
by saving your own picture over the same file name (sources are in `SOURCES.md` there).
