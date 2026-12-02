"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/content";
import { GuideCat, type CatPose } from "./GuideCat";
import { OpenSystemButton, ProjectVisual } from "./ProjectVisual";
import { Arrow, SectionHeader, icons, panel } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

// what the guide cat does and says for each project
function guideFor(i: number) {
  const p = projects[i];
  if (p.confidential) {
    const pose: CatPose = i % 2 === 0 ? "shush" : "lock";
    return { pose, message: pose === "shush" ? "Shh, this one is under NDA. Ask Bintang in an interview." : "Private system. The screens here are recreated." };
  }
  const pose: CatPose = i % 2 === 0 ? "point" : "wave";
  return { pose, message: p.domain ? `This one is live at ${p.domain}` : p.status };
}

export function Work() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const refs = useRef<(HTMLElement | null)[]>([]);
  const visRefs = useRef<(HTMLDivElement | null)[]>([]);

  // gentle parallax: each project visual drifts slower than its card
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      const vh = window.innerHeight;
      refs.current.forEach((card, i) => {
        const vis = visRefs.current[i];
        if (!card || !vis) return;
        const r = card.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the centre
        vis.style.transform = `translate3d(0, ${(p * -34).toFixed(1)}px, 0) scale(1.12)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    // which card sits in the middle of the screen
    const focus = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    // reveal each card once as it scrolls into view
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = Number((e.target as HTMLElement).dataset.index);
          setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
        });
      },
      { threshold: 0.12 }
    );
    refs.current.forEach((el) => {
      if (!el) return;
      focus.observe(el);
      reveal.observe(el);
    });
    return () => {
      focus.disconnect();
      reveal.disconnect();
    };
  }, []);

  const current = projects[active];
  const guide = guideFor(active);

  return (
    <section id="work" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
        <SectionHeader
          icon={icons.work}
          label="Selected work"
          title="Software built around how each business runs."
          sub="ERP, HRIS, and point of sale systems, Web3 programs in Rust, and websites for real clients. I handled each one from requirements to release."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.35fr] lg:gap-16">
          {/* sticky project navigator: short enough to always fit the screen */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <div className="flex items-end gap-2 font-mono">
                <span key={active} className="word-in text-6xl font-semibold tracking-tighter text-foreground">
                  {pad(active + 1)}
                </span>
                <span className="mb-2 text-sm text-neutral-600">/ {pad(projects.length)}</span>
              </div>
              <p key={`t${active}`} className="word-in mt-2 text-sm text-neutral-500">
                {current.category}
              </p>

              {/* progress */}
              <div className="mt-6 h-px w-full bg-white/10">
                <div
                  className="h-px bg-foreground transition-[width] duration-700 ease-out"
                  style={{ width: `${((active + 1) / projects.length) * 100}%` }}
                />
              </div>

              <ol className="mt-6 space-y-0.5">
                {projects.map((p, i) => (
                  <li key={p.slug}>
                    <a
                      href={`#${p.slug}`}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all duration-300 ${
                        active === i ? "bg-white/[0.06] text-foreground" : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      <span
                        className={`h-px transition-all duration-500 ${
                          active === i ? "w-6 bg-foreground" : "w-3 bg-neutral-700 group-hover:w-4 group-hover:bg-neutral-500"
                        }`}
                      />
                      <span className="font-medium tracking-tight">{p.title}</span>
                      {p.confidential && <span className="ml-auto text-[10px] uppercase tracking-wider text-neutral-600">NDA</span>}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <GuideCat pose={guide.pose} message={guide.message} step={active} />
              </div>
            </div>
          </aside>

          {/* scrolling column */}
          <div className="space-y-16 lg:space-y-20">
            {projects.map((p, i) => {
              const isSeen = seen.has(i);
              const isActive = active === i;
              return (
                <article
                  key={p.slug}
                  id={p.slug}
                  data-index={i}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  className={`snap-project group ${panel} scroll-mt-28 p-3 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                    !isSeen
                      ? "translate-y-12 scale-[0.96] opacity-0 blur-[6px]"
                      : isActive
                        ? "translate-y-0 scale-100 opacity-100 blur-0"
                        : "translate-y-0 scale-100 opacity-100 blur-0 lg:scale-[0.97] lg:opacity-45"
                  }`}
                >
                  {p.image ? (
                    <Link href={`/projects/${p.slug}`} className="block overflow-hidden rounded-2xl border border-white/[0.06]">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <div
                          ref={(el) => {
                            visRefs.current[i] = el;
                          }}
                          className="absolute inset-0 will-change-transform"
                        >
                          <Image
                            src={p.image}
                            alt={`${p.title} screenshot`}
                            fill
                            sizes="(min-width: 1024px) 620px, 100vw"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                        {p.domain && (
                          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] text-neutral-300 backdrop-blur">
                            {p.domain}
                          </span>
                        )}
                      </div>
                    </Link>
                  ) : (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.06]">
                      <div
                        ref={(el) => {
                          visRefs.current[i] = el;
                        }}
                        className="absolute inset-0 will-change-transform"
                      >
                        <ProjectVisual project={p} sizes="(min-width: 1024px) 620px, 100vw" interactive />
                      </div>
                    </div>
                  )}

                  <div className="p-4 pt-6 sm:p-5">
                    <p className="flex items-center gap-2 text-sm text-neutral-500">
                      <span className="font-mono text-neutral-600">{pad(i + 1)}</span>
                      {p.client} · {p.type}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.stack.map((s, k) => (
                        <li
                          key={s}
                          className={`rounded-full bg-white/[0.06] px-3 py-1 text-xs text-neutral-300 transition-all duration-500 ${
                            isSeen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                          }`}
                          style={{ transitionDelay: isSeen ? `${250 + k * 45}ms` : "0ms" }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm font-medium text-black transition-opacity hover:opacity-85"
                      >
                        Read case study
                      </Link>
                      {p.url ? (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 px-5 text-sm text-neutral-300 transition-colors hover:bg-white/5 hover:text-foreground"
                        >
                          Visit site <Arrow />
                        </a>
                      ) : (
                        <OpenSystemButton
                          project={p}
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-5 text-sm text-neutral-300 transition-colors hover:bg-white/5 hover:text-foreground"
                        />
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
