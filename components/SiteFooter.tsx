import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";
import { site } from "@/lib/data";

export default function SiteFooter() {
  const phrase = site.motto.map((word) => `${word}.`).join(" ");
  return (
    <footer className="relative isolate mt-16 overflow-hidden bg-black">
      <Image
        src="/assets/stock/smoke-blue.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-45 [mask-image:linear-gradient(transparent_35%,#000_85%)]"
      />
      <p className="sr-only">{phrase}</p>
      <div className="marquee accent-serif py-14 text-6xl uppercase md:py-20 md:text-8xl" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="whitespace-nowrap pr-12">{phrase}</span>
        ))}
      </div>
      <div className="container-x pb-10 text-center">
        <p className="text-muted">Let&apos;s connect and collaborate</p>
        <a
          href={`mailto:${site.email}`}
          className="accent-serif mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-line-strong bg-[#141414]/90 px-5 py-4 text-[clamp(1.2rem,4.6vw,2.25rem)] transition-colors hover:border-foreground md:gap-3 md:px-9"
        >
          {site.email}
          <ArrowUpRight className="size-4 shrink-0 md:size-5" aria-hidden="true" />
        </a>
        <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-white/15 pt-6 text-sm text-[#d0d0d0] lg:flex-row lg:text-left">
          <p>{site.tagline}</p>
          <SocialLinks />
          <p>© 2026 {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
