"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { profile, projects } from "@/data/content";
import { ProjectVisual } from "./ProjectVisual";
import { scrollToSection } from "./SmoothScroll";
import { ProjectIcon } from "./ui";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const items = [
  { id: "home", label: "Home", icon: <path {...P} d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z" /> },
  { id: "work", label: "Work", icon: <><rect {...P} x="3.5" y="7" width="17" height="12.5" rx="2" /><path {...P} d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" /></> },
  { id: "stack", label: "Stack", icon: <path {...P} d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4" /> },
  { id: "about", label: "About", icon: <><circle {...P} cx="12" cy="8.5" r="3.5" /><path {...P} d="M5 20a7 7 0 0 1 14 0" /></> },
];

function WorkMenu({ onClose }: { onClose: () => void }) {
  const [hover, setHover] = useState(0);
  const p = projects[hover];

  return (
    <div className="menu-in absolute left-1/2 top-full mt-3 w-[min(760px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
      <div className="grid gap-4 p-3 md:grid-cols-[1.1fr_1fr]">
        {/* preview */}
        <Link href={`/projects/${p.slug}`} onClick={onClose} className="group hidden rounded-2xl bg-white/[0.04] p-2 md:block">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
            {projects.map((x, i) => (
              <div
                key={x.slug}
                className={`absolute inset-0 transition-all duration-500 ${i === hover ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
              >
                <ProjectVisual project={x} sizes="400px" />
              </div>
            ))}
          </div>
          <p className="mt-3 px-2 leading-snug text-foreground">
            {p.title}. <span className="text-muted">{p.summary}</span>
          </p>
          <p className="mt-2 flex justify-between px-2 pb-1 text-sm text-neutral-500">
            <span>{p.type}</span>
            <span className="text-foreground transition-transform group-hover:translate-x-0.5">Read →</span>
          </p>
        </Link>

        {/* list */}
        <div className="py-2">
          <p className="px-3 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">Case studies</p>
          <ul className="mt-2 max-h-[360px] overflow-y-auto pr-1" data-lenis-prevent>
            {projects.map((x, i) => (
              <li key={x.slug}>
                <Link
                  href={`/projects/${x.slug}`}
                  onClick={onClose}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className={`flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors ${i === hover ? "bg-white/[0.06]" : ""}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-neutral-300">
                    <ProjectIcon slug={x.slug} />
                  </span>
                  <span>
                    <span className="block font-medium text-foreground">{x.title}</span>
                    <span className="block text-sm text-neutral-500">{x.type}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-6 py-3.5 font-mono text-xs text-neutral-500">
        <span>{projects.length} case studies</span>
        <Link href="/#work" onClick={onClose} className="text-foreground hover:underline">
          Browse all work →
        </Link>
      </div>
    </div>
  );
}

export function PillNav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState(onHome ? "home" : "work");
  const [menu, setMenu] = useState(false);
  const closeT = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openMenu = () => {
    clearTimeout(closeT.current);
    setMenu(true);
  };
  const closeMenu = (delay = 150) => {
    clearTimeout(closeT.current);
    closeT.current = setTimeout(() => setMenu(false), delay);
  };

  useEffect(() => {
    if (!onHome) return;
    const ids = [...items.map((i) => i.id), "contact"];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center gap-2 px-4 [&>*]:pointer-events-auto">
        <div className="relative">
          <nav className="group/nav flex items-center gap-1 rounded-full border border-white/10 bg-neutral-900/70 p-1.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            {items.map((it) => {
              const isWork = it.id === "work";
              return (
                <Link
                  key={it.id}
                  href={`/#${it.id}`}
                  aria-label={it.label}
                  onMouseEnter={isWork ? openMenu : () => closeMenu(0)}
                  onMouseLeave={isWork ? () => closeMenu() : undefined}
                  onClick={(e) => {
                    setMenu(false);
                    if (onHome && scrollToSection(it.id)) e.preventDefault();
                  }}
                  className={`flex h-10 items-center rounded-full px-2.5 transition-colors duration-300 ${
                    active === it.id || (isWork && menu)
                      ? "bg-white/12 text-foreground"
                      : "text-neutral-400 hover:text-foreground"
                  }`}
                >
                  <svg width="19" height="19" viewBox="0 0 24 24" className="shrink-0" aria-hidden>
                    {it.icon}
                  </svg>
                  {/* label slides out when the whole nav is hovered */}
                  <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-300 ease-out sm:group-hover/nav:ml-2 sm:group-hover/nav:max-w-[110px] sm:group-hover/nav:opacity-100 sm:group-focus-within/nav:ml-2 sm:group-focus-within/nav:max-w-[110px] sm:group-focus-within/nav:opacity-100">
                    {it.label}
                  </span>
                  {isWork && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 16 16"
                      aria-hidden
                      className={`hidden shrink-0 transition-all duration-300 sm:group-hover/nav:ml-1 sm:group-hover/nav:block ${menu ? "rotate-180" : ""}`}
                    >
                      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  )}
                </Link>
              );
            })}
          </nav>

          {menu && (
            <div className="hidden sm:block" onMouseEnter={openMenu} onMouseLeave={() => closeMenu()}>
              <WorkMenu onClose={() => setMenu(false)} />
            </div>
          )}
        </div>

        <Link
          href="/#contact"
          onClick={(e) => {
            if (onHome && scrollToSection("contact")) e.preventDefault();
          }}
          aria-label="Let's talk"
          className={`group flex items-center gap-2.5 rounded-full bg-foreground py-1.5 pl-1.5 pr-4 text-sm font-medium text-black shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] transition-all duration-300 hover:pr-3 ${
            active === "contact" ? "ring-2 ring-white/30" : ""
          }`}
        >
          {/* a real face, with an "available" dot */}
          <span className="relative size-10 shrink-0">
            <span className="block size-10 overflow-hidden rounded-full ring-2 ring-black/10">
              <Image
                src={profile.avatar}
                alt=""
                width={80}
                height={80}
                className="size-full scale-[2.7] object-cover [object-position:50%_56%] [transform-origin:55%_52%]"
              />
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 grid size-3.5 place-items-center rounded-full bg-foreground">
              <span className="absolute size-2 animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
          </span>
          <span className="whitespace-nowrap">Let&apos;s talk</span>
          <span className="max-w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-w-[16px] group-hover:opacity-100" aria-hidden>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="-translate-x-2 transition-transform duration-300 group-hover:translate-x-0">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </header>

      {onHome && (
        <nav aria-label="Sections" className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 pl-3 lg:flex">
          {[...items.map((i) => i.id), "contact"].map((id) => (
            <a key={id} href={`#${id}`} aria-label={id} className="group flex h-3 items-center">
              <span
                className={`block h-0.5 rounded-full transition-all duration-500 ${
                  active === id ? "w-12 bg-foreground" : "w-4 bg-neutral-600 group-hover:w-7 group-hover:bg-neutral-400"
                }`}
              />
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
