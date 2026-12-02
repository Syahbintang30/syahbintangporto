"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/useTheme";

export type WeatherMode = "rain" | "storm" | "snow" | "stars" | "fireflies" | "meteors";

const LIGHT_SKY: Record<WeatherMode, string> = {
  rain: "radial-gradient(ellipse at top,#dde3ec 0%,#f6f6f3 70%)",
  snow: "radial-gradient(ellipse at top,#e4e9f1 0%,#f6f6f3 70%)",
  fireflies: "radial-gradient(ellipse at bottom,#e8eedf 0%,#f6f6f3 70%)",
  storm: "radial-gradient(ellipse at top,#d4d9e2 0%,#f6f6f3 70%)",
  meteors: "radial-gradient(ellipse at top,#e2e4f1 0%,#f6f6f3 70%)",
  stars: "radial-gradient(ellipse at top,#e9eaee 0%,#f6f6f3 70%)",
};

const SCENES: { mode: WeatherMode; label: string; sky: string; cloud: number }[] = [
  { mode: "rain", label: "Rain", sky: "radial-gradient(ellipse at top,#1a2130 0%,#000 70%)", cloud: 0.6 },
  { mode: "snow", label: "Snow", sky: "radial-gradient(ellipse at top,#1d2430 0%,#000 70%)", cloud: 0.4 },
  { mode: "fireflies", label: "Fireflies", sky: "radial-gradient(ellipse at bottom,#121a10 0%,#000 70%)", cloud: 0.1 },
  { mode: "storm", label: "Thunderstorm", sky: "radial-gradient(ellipse at top,#171a22 0%,#000 70%)", cloud: 0.85 },
  { mode: "meteors", label: "Meteor shower", sky: "radial-gradient(ellipse at top,#10142a 0%,#000 70%)", cloud: 0.05 },
  { mode: "stars", label: "Starry night", sky: "radial-gradient(ellipse at top,#15171c 0%,#000 70%)", cloud: 0.2 },
];

const CYCLE_MS = 3000;
const FADE_MS = 450;

// Depok, West Java — used to pick the first scene
const API =
  "https://api.open-meteo.com/v1/forecast?latitude=-6.4025&longitude=106.7942&current=temperature_2m,weather_code&timezone=Asia%2FJakarta";

function describe(code: number): string {
  if (code >= 95) return "Thunderstorm";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "Rainy";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "Snowy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 1) return "Cloudy";
  return "Clear";
}

function modeFromCode(code: number): WeatherMode {
  if (code >= 95) return "storm";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  return "stars";
}

/* ---------------- particle canvas ---------------- */

type P = { x: number; y: number; z: number; t: number; vx: number; vy: number; life: number };

export function Particles({ mode, light = false }: { mode: WeatherMode; light?: boolean }) {
  // ink colours per theme: light skies need dark particles
  const INK = light
    ? { flash: "60,70,90", rain: "70,90,120", snow: "120,140,170", fly: "202,138,4", star: "40,40,48", meteor: "40,40,60" }
    : { flash: "220,230,255", rain: "200,210,230", snow: "255,255,255", fly: "250,230,140", star: "255,255,255", meteor: "255,255,255" };
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = { rain: 260, storm: 420, snow: 190, stars: 160, fireflies: 45, meteors: 150 }[mode];
    const spawn = (init: boolean): P => ({
      x: Math.random() * (w + 300),
      y: init ? Math.random() * h : -20,
      z: Math.random() * 0.8 + 0.2,
      t: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      life: 0,
    });
    const ps = Array.from({ length: count }, () => spawn(true));
    if (mode === "fireflies") ps.forEach((p) => (p.x = Math.random() * w));

    // shooting stars for "meteors"
    const meteors: P[] = [];
    let flash = 0; // storm lightning

    const frame = () => {
      ctx.clearRect(0, 0, w, h);

      if (mode === "storm") {
        if (Math.random() < 0.004) flash = 1;
        if (flash > 0) {
          ctx.fillStyle = `rgba(${INK.flash},${flash * 0.14})`;
          ctx.fillRect(0, 0, w, h);
          flash -= 0.06;
        }
      }

      for (const p of ps) {
        switch (mode) {
          case "rain":
          case "storm": {
            const fast = mode === "storm" ? 1.45 : 1;
            p.y += (13 * p.z + 4) * fast;
            p.x -= (mode === "storm" ? 6 : 2.4) * p.z;
            const len = 16 * p.z * fast;
            ctx.strokeStyle = `rgba(${INK.rain},${0.1 + 0.3 * p.z})`;
            ctx.lineWidth = p.z > 0.7 ? 1.2 : 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - len * (mode === "storm" ? 0.4 : 0.18), p.y + len);
            ctx.stroke();
            break;
          }
          case "snow":
            p.t += 0.012;
            p.y += 0.35 + 0.9 * p.z;
            p.x += Math.sin(p.t) * 0.45 * p.z;
            ctx.fillStyle = `rgba(${INK.snow},${0.25 + 0.6 * p.z})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 0.8 + 2 * p.z, 0, Math.PI * 2);
            ctx.fill();
            break;
          case "fireflies": {
            p.t += 0.03;
            p.vx += (Math.random() - 0.5) * 0.05;
            p.vy += (Math.random() - 0.5) * 0.05;
            p.vx *= 0.98;
            p.vy *= 0.98;
            p.x += p.vx;
            p.y += p.vy - 0.05;
            if (p.x < 0) p.x = w;
            if (p.x > w) p.x = 0;
            const a = Math.max(0, Math.sin(p.t)) * (0.5 + 0.5 * p.z);
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10 * p.z + 4);
            g.addColorStop(0, `rgba(${INK.fly},${a})`);
            g.addColorStop(1, `rgba(${INK.fly},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 10 * p.z + 4, 0, Math.PI * 2);
            ctx.fill();
            break;
          }
          default: {
            // stars + meteors background
            p.t += 0.02;
            p.y -= 0.05 * p.z;
            const a = 0.12 + 0.45 * (0.5 + 0.5 * Math.sin(p.t));
            ctx.fillStyle = `rgba(${INK.star},${a * p.z + 0.05})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 0.5 + 1.1 * p.z, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (p.y > h + 20 || p.x < -60) Object.assign(p, spawn(false));
        if (p.y < -20) p.y = h + 10;
      }

      if (mode === "meteors") {
        if (Math.random() < 0.035 && meteors.length < 4) {
          meteors.push({ x: Math.random() * w * 0.9 + w * 0.2, y: Math.random() * h * 0.4, z: 1, t: 0, vx: -9, vy: 4.5, life: 1 });
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= 0.018;
          const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
          g.addColorStop(0, `rgba(${INK.meteor},${m.life})`);
          g.addColorStop(1, `rgba(${INK.meteor},0)`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
          ctx.stroke();
          if (m.life <= 0) meteors.splice(i, 1);
        }
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame();
      return () => window.removeEventListener("resize", resize);
    }

    let raf = 0;
    const loop = () => {
      frame();
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, light]);

  return <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden />;
}

/* ---------------- scene: sky + clouds + particles + switcher ---------------- */

export function WeatherScene() {
  const light = useTheme() === "light";
  // starry night until Depok's live weather arrives
  const [index, setIndex] = useState(SCENES.length - 1);
  const [ready, setReady] = useState(false); // true once the loading screen is gone
  const [visible, setVisible] = useState(true);
  const auto = true;
  const [live, setLive] = useState<{ temp: number; desc: string } | null>(null);
  const reduced = useRef(false);

  const goTo = (next: number) => {
    setVisible(false);
    setTimeout(() => {
      setIndex(next);
      setVisible(true);
    }, FADE_MS);
  };

  // start from Depok's real weather
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctrl = new AbortController();
    fetch(API, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d) => {
        setLive({ temp: Math.round(d.current.temperature_2m), desc: describe(d.current.weather_code) });
        const i = SCENES.findIndex((s) => s.mode === modeFromCode(d.current.weather_code));
        if (i >= 0) setIndex(i);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  // wait for the loading screen to finish before cycling
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("is-loading")) return setReady(true);
    const mo = new MutationObserver(() => {
      if (!html.classList.contains("is-loading")) {
        setReady(true);
        mo.disconnect();
      }
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  // auto-cycle scenes
  useEffect(() => {
    if (!ready || !auto || reduced.current) return;
    const id = setTimeout(() => goTo((index + 1) % SCENES.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [index, auto, ready]);

  const scene = SCENES[index];

  return (
    <>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {/* sky tints crossfade */}
        {SCENES.map((s, i) => (
          <div
            key={s.mode}
            className="absolute inset-0 transition-opacity duration-[900ms]"
            style={{ background: light ? LIGHT_SKY[s.mode] : s.sky, opacity: i === index ? 1 : 0 }}
          />
        ))}
        <div className="transition-opacity duration-[900ms]" style={{ opacity: scene.cloud }}>
          <span className="cloud left-[18%] top-[6%] h-24 w-72 [animation-duration:38s]" />
          <span className="cloud left-[52%] top-[18%] h-28 w-96 [animation-duration:46s] [animation-delay:-12s]" />
          <span className="cloud left-[66%] top-[4%] h-24 w-80 [animation-duration:52s] [animation-delay:-30s]" />
          <span className="cloud left-[34%] top-[24%] h-20 w-64 [animation-duration:41s] [animation-delay:-20s]" />
        </div>
        <div className="absolute inset-0 transition-opacity ease-in-out" style={{ opacity: visible ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}>
          <Particles key={`${scene.mode}-${light}`} mode={scene.mode} light={light} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* real weather in Depok — kept separate from the decorative effect */}
      {live && (
        <div className="absolute bottom-24 right-5 z-20 flex h-10 items-center gap-2.5 rounded-full border border-white/10 bg-black/50 px-4 font-mono text-[11px] text-muted backdrop-blur-md sm:right-8">
          Depok · {live.temp}°C · {live.desc}
        </div>
      )}

    </>
  );
}
