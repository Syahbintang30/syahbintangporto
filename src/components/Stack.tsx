"use client";

import {
  siClickhouse,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siIpfs,
  siLaravel,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siRedis,
  siRust,
  siSolana,
  siTailwindcss,
  siTypescript,
  siVite,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";
import { useRef, useState } from "react";
import { profile } from "@/data/content";
import { StarFace } from "./StackStar";
import { SectionHeader, icons, panel } from "./ui";

type Tool = { name: string; icon: SimpleIcon; line: string; main?: boolean; first?: boolean };

// main = what I reach for today; first = where I started coding
const groups: { label: string; note: string; tools: Tool[] }[] = [
  {
    label: "Backend",
    note: "Rust for heavy systems, Express for the rest",
    tools: [
      { name: "Rust", icon: siRust, main: true, line: "My choice for heavy systems like the ERP" },
      { name: "Node.js", icon: siNodedotjs, line: "Runs my Express backends" },
      { name: "Express", icon: siExpress, main: true, line: "Backend for the HRIS and POS" },
      { name: "Laravel", icon: siLaravel, first: true, line: "Where I started building web apps" },
      { name: "PHP", icon: siPhp, line: "Learned it together with Laravel" },
      { name: "Python", icon: siPython, line: "Part of my toolbox" },
    ],
  },
  {
    label: "Frontend",
    note: "Next.js with Rust, Vue with Express",
    tools: [
      { name: "Next.js", icon: siNextdotjs, main: true, line: "Frontend for my Rust systems" },
      { name: "Vue", icon: siVuedotjs, first: true, line: "One of the first frameworks I learned, now paired with Express" },
      { name: "React", icon: siReact, line: "Under the hood of every Next.js app" },
      { name: "TypeScript", icon: siTypescript, main: true, line: "On every project in my current stack" },
      { name: "Tailwind CSS", icon: siTailwindcss, line: "Styling for most of my interfaces" },
    ],
  },
  {
    label: "Data & Infra",
    note: "PostgreSQL first, Redis where speed matters",
    tools: [
      { name: "PostgreSQL", icon: siPostgresql, first: true, line: "My first database, and still my default" },
      { name: "Redis", icon: siRedis, line: "Caching and background job queues" },
      { name: "ClickHouse", icon: siClickhouse, line: "Analytics over large on-chain history" },
      { name: "MySQL", icon: siMysql, line: "Behind the client sites and the POS" },
      { name: "MongoDB", icon: siMongodb, line: "Part of my toolbox" },
      { name: "Docker", icon: siDocker, line: "Packages the backend services for deploy" },
    ],
  },
  {
    label: "Web3 & Tools",
    note: "Solana programs and everyday tools",
    tools: [
      { name: "Solana", icon: siSolana, main: true, line: "Where my Rust programs run on-chain" },
      { name: "IPFS", icon: siIpfs, line: "Storage for on-chain metadata" },
      { name: "Git", icon: siGit, line: "Version control on every project" },
      { name: "Postman", icon: siPostman, line: "Testing APIs before the frontend exists" },
      { name: "Vite", icon: siVite, line: "Build tool for the client sites" },
    ],
  },
];

// Brand colors that are black would vanish on our background — show them white.
const hoverColor = (hex: string) => (hex === "000000" || hex === "181717" ? "var(--foreground)" : `#${hex}`);

type Perch = { x: number; y: number; name: string; line: string; flip: boolean } | null;

function GithubCard() {
  return (
    <a
      href={profile.github}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 pr-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-white/[0.06] transition-all duration-500 group-hover:bg-foreground">
        <svg viewBox="0 0 24 24" className="size-6 fill-foreground transition-all duration-700 group-hover:rotate-[360deg] group-hover:fill-[var(--background)]" aria-hidden>
          <path d={siGithub.path} />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block text-sm text-neutral-500">See the code on</span>
        <span className="mt-0.5 block font-medium">GitHub · @Syahbintang30</span>
      </span>
      <span className="ml-auto text-neutral-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground">
        ↗
      </span>
    </a>
  );
}

export function Stack() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [perch, setPerch] = useState<Perch>(null);

  const land = (el: HTMLElement, t: Tool) => {
    const box = boxRef.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (!box) return;
    setPerch({
      x: r.right - box.left - 18,
      y: r.top - box.top - 24,
      name: t.name,
      line: t.line,
      flip: r.right - box.left > box.width - 280, // keep the bubble on screen
    });
  };

  return (
    <section id="stack" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
        <SectionHeader
          icon={icons.stack}
          label="Stack"
          title="The tools behind the work."
          sub="I started with Laravel, Vue, and PostgreSQL. Today I build heavy systems with Rust and Next.js, and everything else with Express and Vue."
        />

        <div className="mt-10 max-w-sm">
          <GithubCard />
        </div>

        <div ref={boxRef} className="relative mt-14 grid gap-4 md:grid-cols-2" onMouseLeave={() => setPerch(null)}>
          {/* Bintang: flies to whichever tool you hover */}
          <div
            className="pointer-events-none absolute z-20 hidden transition-[left,top] duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1.15)] md:block"
            style={perch ? { left: perch.x, top: perch.y } : { left: "calc(100% - 52px)", top: -64 }}
          >
            <div className={perch ? "star-perch" : "mascot-float"}>
              <StarFace size={44} excited={!!perch} />
            </div>
            <div
              key={perch?.name ?? "idle"}
              className={`bubble-pop absolute top-0 whitespace-nowrap rounded-2xl border ${
                !perch || perch.flip ? "right-12 rounded-br-sm" : "left-11 rounded-bl-sm"
              } border-white/10 bg-neutral-950/90 px-3 py-1.5 text-xs text-neutral-300 shadow-lg backdrop-blur`}
            >
              {perch ? (
                <>
                  <span className="font-medium text-foreground">{perch.name}</span> · {perch.line}
                </>
              ) : (
                "Hover a tool and I'll tell you where it fits"
              )}
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.label} className={`${panel} p-3`}>
              <div className="px-3 pb-3 pt-2">
                <p className="text-sm font-medium">{g.label}</p>
              </div>
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-3 lg:grid-cols-6">
                {g.tools.map((t) => (
                  <li
                    key={t.name}
                    onMouseEnter={(e) => land(e.currentTarget, t)}
                    style={{ "--brand": hoverColor(t.icon.hex) } as React.CSSProperties}
                    className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/[0.035] px-1 py-6 transition-colors duration-300 hover:bg-white/[0.07]"
                  >
                    {(t.first || t.main) && (
                      <span
                        className={`absolute right-2 top-2 rounded-full px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider ${
                          t.first ? "bg-yellow-400/15 text-yellow-300 [:root[data-theme=light]_&]:text-yellow-700" : "bg-white/10 text-neutral-300"
                        }`}
                      >
                        {t.first ? "First" : "Main"}
                      </span>
                    )}
                    <svg
                      role="img"
                      aria-label={t.name}
                      viewBox="0 0 24 24"
                      className="size-8 fill-neutral-500 transition-all duration-300 group-hover:scale-110 group-hover:fill-[var(--brand)]"
                    >
                      <path d={t.icon.path} />
                    </svg>
                    <span className="text-center text-[11px] text-neutral-500 transition-colors duration-300 group-hover:text-foreground">
                      {t.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
