"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/data/content";
import { ScaledMock } from "./ProjectVisual";

type Card = {
  key: string;
  src?: string;
  cover?: { slug: string; title: string; type: string; confidential?: boolean };
  label: string;
  href: string;
  pos: string; // tailwind position + width
  rotate: number;
  depth: number; // parallax strength
  delay: string;
  contain?: boolean;
};

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
const guitar = bySlug("guitarclassbynde");
const nutra = bySlug("nutrafood");
const eshbi = bySlug("eshbi");
const erp = bySlug("manufacturing-erp");

const cards: Card[] = [
  { key: "nutra", src: nutra.image!, label: nutra.domain!, href: nutra.url!, pos: "left-[3%] top-[10%] w-[250px]", rotate: -8, depth: 26, delay: "0s" },
  { key: "eshbi", src: eshbi.image!, label: eshbi.domain!, href: eshbi.url!, pos: "right-[4%] top-[14%] w-[270px]", rotate: 7, depth: 40, delay: "-1.6s" },
  { key: "guitar", src: guitar.image!, label: guitar.domain!, href: guitar.url!, pos: "left-[7%] bottom-[16%] w-[230px]", rotate: 6, depth: 34, delay: "-3.1s" },
  { key: "erp", cover: erp, label: "manufacturing-erp", href: `/projects/${erp.slug}`, pos: "right-[8%] bottom-[14%] w-[230px]", rotate: -6, depth: 20, delay: "-2.2s" },
];

export function FloatingCards() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        wrap.current?.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
          const d = Number(el.dataset.depth);
          el.style.transform = `translate3d(${-x * d}px, ${-y * d}px, 0)`;
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
      {cards.map((c, i) => (
        <div
          key={c.key}
          data-depth={c.depth}
          className={`absolute ${c.pos} transition-transform duration-500 ease-out`}
        >
          <div className="card-in" style={{ animationDelay: `${300 + i * 120}ms` }}>
            <div className="card-float" style={{ animationDelay: c.delay }}>
              <a
                href={c.href}
                target={c.href.startsWith("/") ? undefined : "_blank"}
                rel="noreferrer"
                tabIndex={-1}
                style={{ "--r": `${c.rotate}deg` } as React.CSSProperties}
                className="pointer-events-auto block rotate-[var(--r)] overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] brightness-[0.6] transition-all duration-500 hover:z-20 hover:rotate-0 hover:scale-[1.06] hover:border-neutral-600 hover:brightness-100"
              >
                <div className="flex items-center gap-1.5 px-2 pb-1.5 pt-0.5">
                  <span className="size-1.5 rounded-full bg-neutral-700" />
                  <span className="size-1.5 rounded-full bg-neutral-700" />
                  <span className="size-1.5 rounded-full bg-neutral-700" />
                  <span className="ml-2 truncate font-mono text-[10px] text-muted">{c.label}</span>
                </div>
                <div className={`relative aspect-[16/10] overflow-hidden rounded-xl ${c.contain ? "bg-white" : ""}`}>
                  {c.src ? (
                    <Image
                      src={c.src}
                      alt=""
                      fill
                      sizes="280px"
                      className={c.contain ? "object-contain p-2" : "object-cover object-top"}
                    />
                  ) : (
                    c.cover && <ScaledMock slug={c.cover.slug} />
                  )}
                </div>
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
