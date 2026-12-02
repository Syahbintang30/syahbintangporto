import { profile, projects } from "@/data/content";
import { Avatar } from "./Avatar";
import { CopyEmail } from "./CopyEmail";
import { GithubCorner } from "./GithubCorner";
import { RotatingWord } from "./RotatingWord";
import { WeatherScene } from "./Weather";

const facts = ["IPB University", "ERP · HRIS · Web3", `${projects.length} shipped projects`];

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-svh overflow-hidden">
      <WeatherScene />
      <GithubCorner href={profile.github} />

      <div className="mx-auto flex min-h-svh max-w-7xl flex-col px-5 pt-28 sm:px-10">
        <div className="grid flex-1 items-center gap-10 pb-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          {/* left — rotating headline + actions */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <p className="reveal font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 [animation-delay:0ms]">
              Full-stack
            </p>
            <h1 className="reveal mt-3 text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.05em] [animation-delay:100ms]">
              <RotatingWord words={["Engineer", "Builder", "Problem solver", "Rust dev", "Laravel dev"]} />
            </h1>
            <div className="reveal mt-9 flex flex-wrap justify-center gap-3 lg:justify-start [animation-delay:260ms]">
              <a
                href="#about"
                className="flex h-11 items-center rounded-full border border-line bg-black/50 px-6 text-sm backdrop-blur transition-colors hover:bg-white/5"
              >
                About me
              </a>
              <a
                href="#work"
                className="flex h-11 items-center gap-2 rounded-full border-2 border-foreground/80 bg-black/50 px-6 text-sm font-medium backdrop-blur transition-colors hover:bg-foreground hover:text-black"
              >
                See my work <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          {/* center — illustrated avatar */}
          <div className="reveal order-1 flex justify-center lg:order-2 [animation-delay:180ms]">
            <Avatar />
          </div>

          {/* right — intro */}
          <div className="reveal order-3 mx-auto max-w-md text-center lg:mx-0 lg:text-left [animation-delay:340ms]">
            <p className="text-lg font-semibold text-foreground">Hi, I&apos;m Syah Bintang</p>
            <p className="mt-3 text-lg leading-snug text-foreground/90">
              Software Engineer building software around real business needs.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              I turn complex workflows into practical web applications, from understanding business requirements and
              designing application logic to building backend systems, databases, and user-facing features.
            </p>
            <p className="mt-4 text-sm text-neutral-500">Based in Depok, Indonesia · Open to full-time opportunities.</p>
            <div className="mt-7 flex justify-center lg:justify-start">
              <CopyEmail email={profile.email} />
            </div>
          </div>
        </div>

        <ul className="reveal relative z-10 flex flex-wrap justify-center gap-2 pb-10 [animation-delay:560ms]">
          {facts.map((f) => (
            <li key={f} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-neutral-400 backdrop-blur sm:text-sm">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
