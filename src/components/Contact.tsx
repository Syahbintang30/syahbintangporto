import { siGithub, siInstagram, siWhatsapp } from "simple-icons";
import { profile } from "@/data/content";
import { CopyButton } from "./CopyEmail";
import { Chip, icons } from "./ui";

const LINKEDIN_PATH =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z";

const channels = [
  {
    name: "LinkedIn",
    handle: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    note: "Work history and references",
    href: profile.linkedin,
    path: LINKEDIN_PATH,
  },
  {
    name: "WhatsApp",
    handle: "+62 878 9402 0939",
    note: "Fastest way to reach me",
    href: profile.whatsapp,
    path: siWhatsapp.path,
  },
  {
    name: "Instagram",
    handle: "@syahbintang30",
    note: "Life outside of work",
    href: profile.instagram,
    path: siInstagram.path,
  },
  {
    name: "GitHub",
    handle: profile.github.replace(/^https?:\/\//, ""),
    note: "Code and side projects",
    href: profile.github,
    path: siGithub.path,
  },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
        <Chip icon={icons.mail}>Contact</Chip>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
            Got a process that deserves better software?
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted lg:pb-2">
            Whether you&apos;re hiring for your team or need a system built, tell me what your business needs.
          </p>
        </div>

        {/* the main action: write to me */}
        <div className="mt-14 border-y border-white/10 py-8">
          <p className="text-sm text-neutral-500">Email me at</p>
          <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <a
              id="contact-email"
              href={`mailto:${profile.email}`}
              className="group relative w-fit break-all text-[clamp(1.6rem,4.2vw,3.25rem)] font-medium tracking-[-0.03em] text-foreground"
            >
              {profile.email}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 group-hover:scale-x-100" />
              <span className="ml-3 inline-block text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground">
                ↗
              </span>
            </a>
            <CopyButton text={profile.email} />
          </div>
        </div>

        {/* other channels */}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.name}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-neutral-300 transition-colors group-hover:bg-white group-hover:text-black">
                  <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden>
                    <path d={c.path} />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-neutral-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground">
                      ↗
                    </span>
                  </span>
                  <span className="mt-1 block truncate text-sm text-neutral-400">{c.handle}</span>
                  <span className="mt-0.5 block text-xs text-neutral-600">{c.note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
