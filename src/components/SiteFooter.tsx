import Link from "next/link";
import { profile } from "@/data/content";
import { LogoW } from "./Logo";
import { QuoteBand } from "./QuoteBand";

const menu = [
  ["Home", "/#home"],
  ["Work", "/#work"],
  ["Stack", "/#stack"],
  ["About", "/#about"],
] as const;

const contact = [
  ["Email", `mailto:${profile.email}`],
  ["LinkedIn", profile.linkedin],
  ["GitHub", profile.github],
  ["WhatsApp", profile.whatsapp],
  ["Instagram", profile.instagram],
] as const;

function Column({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return (
    <div className="w-40">
      <p className="text-sm text-neutral-300">{title}</p>
      <ul className="mt-5 space-y-1">
        {links.map(([label, href]) => {
          const external = href.startsWith("http") || href.startsWith("mailto:");
          const cls =
            "block border-b border-white/10 py-2.5 text-[15px] text-neutral-500 transition-colors hover:border-white/40 hover:text-foreground";
          return (
            <li key={label}>
              {external ? (
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                  {label}
                </a>
              ) : (
                <Link href={href} className={cls}>
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <>
    <QuoteBand />
    <footer className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          <Link href="/#home" aria-label="Back to top" className="h-fit">
            <LogoW size={44} className="transition-transform duration-300 hover:-rotate-6 hover:scale-105" />
          </Link>
          <div className="flex gap-10 sm:gap-16">
            <Column title="Menu" links={menu} />
            <Column title="Contact" links={contact} />
          </div>
        </div>

        <p className="mt-20 text-center text-[15px] text-neutral-500">
          Designed and built by Wardell · © {new Date().getFullYear()} Syah Bintang
        </p>
      </div>

      {/* giant nickname bleeding off the bottom edge */}
      <div className="pointer-events-none mt-10 select-none" aria-hidden>
        <svg viewBox="0 0 1000 178" className="block w-full">
          <text
            x="-6"
            y="196"
            textLength="1012"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="var(--font-geist-sans), sans-serif"
            fontWeight="700"
            fontSize="236"
            fill="#161616"
          >
            WARDELL
          </text>
        </svg>
      </div>
    </footer>
    </>
  );
}
