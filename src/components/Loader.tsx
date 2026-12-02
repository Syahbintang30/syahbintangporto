"use client";

import { useEffect, useMemo, useState } from "react";

/* ---------- isometric keyboard geometry ---------- */

type Key = { x0: number; y0: number; x1: number; y1: number; label?: string };

// 60% layout, units = 1 key
const ROWS: [number, string?][][] = [
  [[1, "`"], [1, "1"], [1, "2"], [1, "3"], [1, "4"], [1, "5"], [1, "6"], [1, "7"], [1, "8"], [1, "9"], [1, "0"], [1, "-"], [1, "="], [2]],
  [[1.5], [1, "Q"], [1, "W"], [1, "E"], [1, "R"], [1, "T"], [1, "Y"], [1, "U"], [1, "I"], [1, "O"], [1, "P"], [1, "["], [1, "]"], [1.5]],
  [[1.75], [1, "A"], [1, "S"], [1, "D"], [1, "F"], [1, "G"], [1, "H"], [1, "J"], [1, "K"], [1, "L"], [1, ";"], [1, "'"], [2.25]],
  [[2.25], [1, "Z"], [1, "X"], [1, "C"], [1, "V"], [1, "B"], [1, "N"], [1, "M"], [1, ","], [1, "."], [1, "/"], [2.75]],
  [[1.25], [1.25], [1.25], [6.25, " "], [1.25], [1.25], [1.25], [1.25]],
];

const KEYS: Key[] = ROWS.flatMap((row, y) => {
  let x = 0;
  return row.map(([w, label]) => {
    const k = { x0: x, y0: y, x1: x + w, y1: y + 1, label };
    x += w;
    return k;
  });
});

const C = Math.cos(Math.PI / 6);
const S = Math.sin(Math.PI / 6);
const U = 24;
const iso = (x: number, y: number, z: number) => [(x - y) * C * U, ((x + y) * S - z) * U] as const;
const poly = (pts: (readonly [number, number])[]) => pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

function boxFaces(x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, t = 0) {
  const top = [iso(x0 + t, y0 + t, z1), iso(x1 - t, y0 + t, z1), iso(x1 - t, y1 - t, z1), iso(x0 + t, y1 - t, z1)];
  const front = [iso(x0, y1, z0), iso(x1, y1, z0), iso(x1 - t, y1 - t, z1), iso(x0 + t, y1 - t, z1)];
  const right = [iso(x1, y0, z0), iso(x1, y1, z0), iso(x1 - t, y1 - t, z1), iso(x1 - t, y0 + t, z1)];
  return { top: poly(top), front: poly(front), right: poly(right) };
}

const STAR =
  "M50 8 L61.8 35.8 L91.8 38.4 L69 58.2 L75.9 87.6 L50 72 L24.1 87.6 L31 58.2 L8.2 38.4 L38.2 35.8 Z";

function LoaderStar() {
  return (
    <svg viewBox="0 0 100 100" className="size-[22px] drop-shadow-[0_0_10px_rgba(255,255,255,0.45)]" aria-hidden>
      <path d={STAR} fill="#f5f5f5" stroke="#f5f5f5" strokeWidth="10" strokeLinejoin="round" />
      <ellipse cx="41" cy="50" rx="4.5" ry="6" fill="#0a0a0a" />
      <ellipse cx="59" cy="50" rx="4.5" ry="6" fill="#0a0a0a" />
      <path d="M44 62 Q50 67 56 62" stroke="#0a0a0a" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function LoaderCat() {
  const ink = "#e5e5e5";
  return (
    <svg viewBox="0 0 48 34" className="h-[30px] w-[42px] overflow-visible" aria-hidden>
      <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" fill="none">
        {/* legs: back pair & front pair swing in opposite phase */}
        <g className="cat-leg-a">
          <path d="M13 23 L12 31" />
          <path d="M27 23 L28 31" />
        </g>
        <g className="cat-leg-b">
          <path d="M17 23 L18 31" />
          <path d="M31 22 L30 31" />
        </g>
        {/* tail */}
        <path className="cat-tail" d="M9 17 Q2 13 4 5" />
      </g>
      {/* body */}
      <ellipse cx="21" cy="18" rx="13" ry="7" fill="#0a0a0a" stroke={ink} strokeWidth="1.6" />
      {/* head */}
      <g className="cat-head">
        <path d="M30.5 9 L31.5 2.5 L35 7 Z M37 7 L40.5 2.5 L41.5 9.5 Z" fill="#0a0a0a" stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="36" cy="12" r="6.6" fill="#0a0a0a" stroke={ink} strokeWidth="1.6" />
        <circle cx="38.6" cy="11.2" r="1" fill={ink} />
        <path d="M41 14.2 l3 -0.6 M41 15.4 l3 0.6" stroke={ink} strokeWidth="0.8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const NAME = "SYAH BINTANG";
const TYPE_MS = 130;
const MIN_MS = 2200;

export function Loader() {
  const [phase, setPhase] = useState<"on" | "out" | "gone">("on");
  const [progress, setProgress] = useState(0);
  const [typed, setTyped] = useState(0);
  const [caught, setCaught] = useState(false);

  const geo = useMemo(() => {
    const G = 0.06;
    const keys = [...KEYS]
      .sort((a, b) => a.x0 + a.y0 - (b.x0 + b.y0))
      .map((k) => ({
        k,
        up: boxFaces(k.x0 + G, k.y0 + G, k.x1 - G, k.y1 - G, 0, 0.55, 0.12),
        down: boxFaces(k.x0 + G, k.y0 + G, k.x1 - G, k.y1 - G, 0, 0.28, 0.12),
        cUp: iso((k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2, 0.55),
        cDown: iso((k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2, 0.28),
      }));
    const plate = boxFaces(-0.35, -0.35, 15.35, 5.35, -0.55, 0, 0);
    return { keys, plate };
  }, []);

  useEffect(() => {
    // a refresh always starts at the top (Home): don't restore the old scroll
    // position and drop any #section from the URL
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    // keep Next.js' own history.state intact — wiping it breaks the router
    if (window.location.hash) history.replaceState(history.state, "", window.location.pathname + window.location.search);
    window.scrollTo(0, 0);

    const done = () => {
      document.documentElement.classList.remove("is-loading");
      setPhase("gone");
    };

    // shows on every full page load / refresh (client-side navigation keeps the layout mounted, so it won't replay)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    let finished = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      if (finished) return;
      finished = true;
      clearInterval(iv);
      setProgress(100);
      setTyped(NAME.length);
      setCaught(true);
      timers.push(
        setTimeout(() => {
          // release the page (hero reveal animations) as the loader starts fading
          document.documentElement.classList.remove("is-loading");
          setPhase("out");
        }, 750)
      );
      timers.push(
        setTimeout(() => {
          document.body.style.overflow = "";
          done();
        }, 1550)
      );
    };

    // timer-driven (not rAF) so it can never stall, e.g. in background tabs
    const iv = setInterval(() => {
      const now = performance.now();
      const t = Math.min(1, (now - start) / MIN_MS);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const target = loaded ? eased * 100 : Math.min(eased * 100, 92);
      setProgress(Math.floor(target));
      setTyped(Math.min(NAME.length, Math.floor((now - start - 200) / TYPE_MS)));
      if (target >= 100) finish();
    }, 33);

    // hard safety net: never hold the page for more than 6s
    timers.push(setTimeout(finish, 6000));

    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  const pressed = typed > 0 && typed <= NAME.length ? NAME[typed - 1] : null;

  return (
    <div
      className={`loader theme-dark fixed inset-0 z-[100] grid place-items-center bg-[#0a0a0a] transition-all duration-700 ease-[cubic-bezier(.7,0,.3,1)] ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      role="status"
      aria-label="Loading"
    >
      {/* plain, quiet background with a whisper of film grain */}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.035]" aria-hidden />
      <div className={`relative flex flex-col items-center transition-transform duration-700 ${phase === "out" ? "scale-95 -translate-y-4" : ""}`}>
        <svg viewBox="-130 -35 470 310" className="w-[min(460px,86vw)]" aria-hidden>
          {/* case */}
          <g fill="#0a0a0a" stroke="#3b3b3b" strokeWidth="1" strokeLinejoin="round">
            <polygon points={geo.plate.front} />
            <polygon points={geo.plate.right} />
            <polygon points={geo.plate.top} fill="#0d0d0d" />
          </g>
          {/* keys, back to front */}
          {geo.keys.map(({ k, up, down, cUp, cDown }, i) => {
            const on = pressed !== null && k.label === pressed;
            const f = on ? down : up;
            return (
              <g
                key={i}
                fill="#0a0a0a"
                stroke={on ? "#f5f5f5" : "#3b3b3b"}
                strokeWidth={on ? 1.4 : 1}
                strokeLinejoin="round"
                style={{ transition: "stroke 120ms" }}
              >
                <polygon points={f.front} />
                <polygon points={f.right} />
                <polygon points={f.top} fill={on ? "#161616" : "#0c0c0c"} />
                {k.label && k.label !== " " && (
                  // legend printed flat on the keycap's top face (isometric plane)
                  <text
                    transform={`matrix(${C} ${S} ${-C} ${S} ${(on ? cDown : cUp)[0]} ${(on ? cDown : cUp)[1]})`}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="9"
                    fontFamily="var(--font-geist-mono), monospace"
                    fill={on ? "#ffffff" : "#4a4a4a"}
                    stroke="none"
                    style={{ transition: "fill 120ms" }}
                  >
                    {k.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="mt-8 w-[260px] font-mono text-[13px] text-neutral-400">
          {/* cat chasing the star along the bar */}
          <div className="relative h-11 overflow-x-clip">
            <div
              className="absolute bottom-0 transition-[left] duration-150 ease-linear"
              style={{ left: `calc(${progress}% - 11px)` }}
            >
              <div className={caught ? "star-caught" : "star-hop"}>
                <LoaderStar />
              </div>
            </div>
            <div
              className="absolute bottom-0 transition-[left] duration-150 ease-linear"
              style={{ left: `calc(${progress}% - ${caught ? 40 : 66}px)` }}
            >
              <div className={caught ? "cat-pounce" : "cat-walk"}>
                <LoaderCat />
              </div>
            </div>
          </div>
          <div className="h-px w-full bg-white/10">
            <div className="h-px bg-neutral-200 transition-[width] duration-150" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-3 flex justify-between">
            <span className="truncate">
              {typed > 0 ? NAME.slice(0, typed).toLowerCase() : "loading"}
              <span className="caret">_</span>
            </span>
            <span className="tabular-nums">{String(progress).padStart(3, "0")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
