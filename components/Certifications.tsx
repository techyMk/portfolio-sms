import { Download, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {certifications.map((c) => {
        const view = c.url || c.pdf;
        return (
          <li key={c.title} className="panel flex flex-col p-6">
            <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {c.issuer}
              {c.platform && ` · ${c.platform}`}
            </p>
            <p className="mb-6 mt-4 leading-relaxed text-muted">{c.text}</p>
            <div className="mt-auto flex flex-wrap gap-3">
              {view ? (
                <a
                  href={view}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate: ${c.title} (opens in a new tab)`}
                  className="btn btn-outline"
                >
                  View Certificate
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <button type="button" disabled className="btn border border-line text-muted">
                  Certificate link coming soon
                </button>
              )}
              {c.pdf && (
                <a href={c.pdf} download aria-label={`Download PDF: ${c.title}`} className="btn btn-outline">
                  <Download className="size-4" aria-hidden="true" />
                  PDF
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
