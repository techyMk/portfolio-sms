import { BrandIcon } from "@/components/Icons";
import { socials } from "@/lib/data";

export default function SocialLinks() {
  return (
    <ul className="flex items-center gap-1">
      {socials
        .filter((s) => s.url)
        .map((s) => (
          <li key={s.id}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              className="grid size-11 place-items-center text-muted transition-colors hover:text-foreground"
            >
              <BrandIcon id={s.id} className="size-6" />
            </a>
          </li>
        ))}
    </ul>
  );
}
