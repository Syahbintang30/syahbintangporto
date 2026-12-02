"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { profile, type Project } from "@/data/content";
import { mockHost, mockups } from "./mockups";
import { ProjectCover } from "./ui";

const BASE_W = 1000;
const BASE_H = 625;

/** Renders a fixed 1000×625 mockup scaled to fill its (16:10) container. */
export function ScaledMock({ slug, blur = true }: { slug: string; blur?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const Mock = mockups[slug];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / BASE_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!Mock) return null;
  return (
    <div ref={ref} className={`theme-dark absolute inset-0 overflow-hidden ${blur ? "scale-[1.06] blur-[7px] saturate-[0.85]" : ""}`}>
      <div
        className="origin-top-left"
        style={{ width: BASE_W, height: BASE_H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
        aria-hidden
      >
        <Mock />
      </div>
    </div>
  );
}

/* ---------------- restricted access dialog ---------------- */

const RestrictedCtx = createContext<(p: Project) => void>(() => {});

export function RestrictedProvider({ children }: { children: React.ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setProject(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [project]);

  return (
    <RestrictedCtx.Provider value={setProject}>
      {children}
      {project &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-md"
            onClick={() => setProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="restricted-title"
          >
            <div
              className="restricted-in relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 p-8 text-center shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_70%)]" />
              <p className="relative font-mono text-[11px] tracking-[0.2em] text-neutral-600">ERROR 403 · {mockHost[project.slug] ?? "private"}</p>

              {/* lock: shackle snaps shut */}
              <div className="relative mx-auto mt-6 grid size-20 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-foreground">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    className="lock-shackle"
                    d="M8 10.5V8a4 4 0 0 1 8 0v2.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="12" cy="15" r="1.3" fill="currentColor" />
                </svg>
              </div>

              <h2 id="restricted-title" className="relative mt-6 text-2xl font-semibold tracking-tight">
                Restricted access
              </h2>
              <p className="relative mt-3 text-[15px] leading-relaxed text-muted">
                <span className="text-foreground">{project.title}</span> runs inside a client&apos;s private
                infrastructure{project.confidential ? " and is protected by an NDA" : ""}. Access is limited to the
                client&apos;s own team. Screens on this site are recreated with sample data to keep their business
                confidential.
              </p>
              <p className="relative mt-3 text-sm text-neutral-500">
                I can walk you through the architecture, the business logic, and how it was built in an interview.
              </p>

              <div className="relative mt-7 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${project.title}`)}`}
                  className="flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-black transition-opacity hover:opacity-85"
                >
                  Book a walkthrough
                </a>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setProject(null)}
                  className="flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-6 text-sm transition-colors hover:bg-white/10"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </RestrictedCtx.Provider>
  );
}

export const useRestricted = () => useContext(RestrictedCtx);

/** Button that tries to "open" a private system and gets the restricted dialog. */
export function OpenSystemButton({ project, className = "" }: { project: Project; className?: string }) {
  const open = useRestricted();
  return (
    <button type="button" onClick={() => open(project)} className={className}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      Open system
    </button>
  );
}

/**
 * The visual for a project: screenshot if public, otherwise a mockup.
 * `interactive` mockups show a lock on hover and open the restricted dialog on click.
 */
export function ProjectVisual({
  project: p,
  sizes,
  priority,
  interactive = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  interactive?: boolean;
}) {
  const open = useRestricted();

  if (p.image) {
    return <Image src={p.image} alt={`${p.title} screenshot`} fill priority={priority} sizes={sizes} className="object-cover object-top" />;
  }
  if (!mockups[p.slug]) {
    return <ProjectCover slug={p.slug} title={p.title} type={p.type} confidential={p.confidential} />;
  }

  const body = (
    <>
      <ScaledMock slug={p.slug} />
      <span className="pointer-events-none absolute inset-0 bg-black/25" />
      <span className="pointer-events-none absolute inset-0 grid place-items-center">
        <span className="flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-sm text-neutral-200 backdrop-blur">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Private system · NDA
        </span>
      </span>
      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] text-neutral-400 backdrop-blur">
        Recreated with sample data · NDA
      </span>
    </>
  );

  if (!interactive) return body;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        open(p);
      }}
      className="group/lock absolute inset-0 block cursor-not-allowed text-left"
      aria-label={`${p.title}, restricted. View access details`}
    >
      {body}
      <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/lock:bg-black/30" />
      <span className="pointer-events-none absolute inset-x-0 bottom-[30%] text-center text-xs text-neutral-400 opacity-0 transition-opacity duration-300 group-hover/lock:opacity-100">
        Click for access details
      </span>
    </button>
  );
}
