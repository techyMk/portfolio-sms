import RampMark from "@/components/RampMark";
import { footer, site } from "@/lib/data";

const linkClass =
  "link-underline meta-label text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <RampMark />
          <p className="mt-4 max-w-sm font-display text-lg font-semibold tracking-tight text-foreground">
            {footer.tagline}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          <li>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              Email
            </a>
          </li>
          <li>
            <a href="#home" className={linkClass}>
              Back to top
            </a>
          </li>
        </ul>
      </div>
      <div className="container-x flex flex-col justify-between gap-1 border-t border-line py-6 font-mono text-[0.6875rem] text-faint sm:flex-row">
        <p>&copy; 2026 &#183; {site.name}</p>
        <p>Next.js &#183; Tailwind CSS &#183; TypeScript</p>
      </div>
    </footer>
  );
}
