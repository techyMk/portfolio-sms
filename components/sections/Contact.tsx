"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Download, Send } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data";

const fieldClass =
  "mt-1 w-full border-b border-line bg-transparent px-0 py-3 text-sm text-foreground transition-colors placeholder:text-faint focus:border-accent focus:outline-none focus:shadow-[0_1px_0_0_var(--color-accent)]";

const rowLinkClass =
  "group meta-label flex items-center justify-between py-4 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message} — ${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    window.setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad border-t border-line"
    >
      <div className="container-x">
        <SectionHeading
          id="contact-heading"
          title="Contact"
          lede="Open to research collaborations, CFD consulting, and engineering roles."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="meta-label mb-3 text-faint">Write to</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline box-decoration-clone break-all font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
            >
              {site.email}
            </a>

            <ul className="mt-10">
              <li className="border-t border-b border-line">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowLinkClass}
                >
                  LinkedIn
                  <ArrowUpRight
                    className="size-3.5 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li className="border-b border-line">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowLinkClass}
                >
                  GitHub
                  <ArrowUpRight
                    className="size-3.5 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li className="border-b border-line">
                <a href={site.resume} download className={rowLinkClass}>
                  Download resume
                  <Download
                    className="size-3.5 text-faint transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={handleSubmit}>
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="meta-label text-faint">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="meta-label text-faint">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-7">
                <label htmlFor="contact-message" className="meta-label text-faint">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Project, research idea, or role"
                  className={fieldClass}
                />
              </div>

              <div className="mt-10">
                <Button type="submit">
                  <span className="grid place-items-center">
                    {/* invisible ghost of the wider label pins the button
                        width so the swap doesn't resize it */}
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 inline-flex items-center gap-2"
                    >
                      Opening mail app
                      <Check className="size-4" />
                    </span>
                    {/* key remount replays the fade-up on status change */}
                    <span
                      key={status}
                      className="fade-up col-start-1 row-start-1 inline-flex items-center gap-2"
                    >
                      {status === "idle" ? (
                        <>
                          Send message
                          <Send className="size-4" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Opening mail app
                          <Check className="size-4" aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </span>
                </Button>
              </div>

              {/* Always mounted so the live region is registered before updates. */}
              <p role="status" className="sr-only">
                {status === "sent" ? "Message ready — opening your mail app." : ""}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
