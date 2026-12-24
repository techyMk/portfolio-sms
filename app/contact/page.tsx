import { Download, Mail, MapPin } from "lucide-react";
import { BrandIcon } from "@/components/Icons";
import { PageHeader } from "@/components/ui";
import { contact, resumeUrl, site, socials } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = pageMeta(
  "Contact",
  `Contact ${site.name} about professional opportunities, research discussions and academic collaboration.`,
  "/contact"
);

export default function ContactPage() {
  const linkedin = socials.find((s) => s.id === "linkedin")?.url;
  return (
    <>
      <PageHeader title={contact.title}>
        {contact.body.map((p) => <p key={p}>{p}</p>)}
      </PageHeader>
      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <ul className="space-y-5">
            <li className="flex gap-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-foreground">{site.email}</a>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
              {site.location}
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <BrandIcon id="linkedin" className="size-4" />
                Connect on LinkedIn
              </a>
            )}
            <a href={`mailto:${site.email}`} className="btn btn-outline">
              <Mail className="size-4" aria-hidden="true" />
              Send an Email
            </a>
            {resumeUrl && (
              <a href={resumeUrl} download className="btn btn-outline">
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
