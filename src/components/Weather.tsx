"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/useTheme";

/** rain / clear night for dark mode, sunshine for light mode */
export type WeatherMode = "rain" | "clear" | "sun";

const DARK_SCENES: { mode: WeatherMode; sky: string; cloud: number }[] = [
  { mode: "rain", sky: "radial-gradient(ellipse at top,#1a2130 0%,#000 70%)", cloud: 0.6 },
  { mode: "clear", sky: "radial-gradient(ellipse at top,#15171c 0%,#000 70%)", cloud: 0.15 },
];

const SUN_SKY = "radial-gradient(ellipse 70% 60% at 82% 0%,#fdf1d4 0%,#f9f4e6 40%,#f6f6f3 75%)";

const CYCLE_MS = 6000;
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

const isRain = (code: number) => code >= 51;

/* ---------------- particle canvas ---------------- */

type P = { x: number; y: number; z: number; t: number; vx: number; vy: number };

export function Particles({ mode }: { mode: WeatherMode }) {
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

    const count = { rain: 260, clear: 160, sun: 28 }[mode];
    const spawn = (init: boolean): P => ({
      x: Math.random() * (w + 300),
      y: init ? Math.random() * h : -20,
      z: Math.random() * 0.8 + 0.2,
      t: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.15 + 0.05),
    });
    const ps = Array.from({ length: count }, () => spawn(true));
    if (mode === "sun") ps.forEach((p) => (p.x = Math.random() * w));

    let time = 0;

    const drawSun = () => {
      // soft sun just off the top-right corner, with slowly turning rays
      const sx = w * 0.84;
      const sy = -h * 0.04;
      const pulse = 1 + Math.sin(time * 0.6) * 0.03;
      const r = Math.min(w, h) * 0.55 * pulse;

      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
      glow.addColorStop(0, "rgba(255,214,120,0.55)");
      glow.addColorStop(0.18, "rgba(255,214,120,0.28)");
      glow.addColorStop(0.5, "rgba(255,226,160,0.1)");
      glow.addColorStop(1, "rgba(255,230,170,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(time * 0.03);
      const rays = 12;
      const len = r * 1.6;
      for (let i = 0; i < rays; i++) {
        ctx.rotate((Math.PI * 2) / rays);
        const g = ctx.createLinearGradient(0, 0, len, 0);
        g.addColorStop(0, "rgba(255,210,110,0.14)");
        g.addColorStop(1, "rgba(255,210,110,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(len, -len * 0.06);
        ctx.lineTo(len, len * 0.06);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    const frame = () => {
      time += 1 / 60;
      ctx.clearRect(0, 0, w, h);
      if (mode === "sun") drawSun();

      for (const p of ps) {
        if (mode === "rain") {
          p.y += 13 * p.z + 4;
          p.x -= 2.4 * p.z;
          const len = 16 * p.z;
          ctx.strokeStyle = `rgba(200,210,230,${0.1 + 0.3 * p.z})`;
          ctx.lineWidth = p.z > 0.7 ? 1.2 : 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - len * 0.18, p.y + len);
          ctx.stroke();
        } else if (mode === "clear") {
          p.t += 0.02;
          p.y -= 0.05 * p.z;
          const a = 0.12 + 0.45 * (0.5 + 0.5 * Math.sin(p.t));
          ctx.fillStyle = `rgba(255,255,255,${a * p.z + 0.05})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 0.5 + 1.1 * p.z, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // sun: a few warm motes drifting up through the light
          p.t += 0.015;
          p.x += p.vx + Math.sin(p.t) * 0.15;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          const a = (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(p.t * 1.3))) * p.z;
          const rad = 1.5 + 3 * p.z;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad * 2.5);
          g.addColorStop(0, `rgba(230,170,60,${a})`);
          g.addColorStop(1, "rgba(230,170,60,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        if (p.y > h + 20 || p.x < -60) Object.assign(p, spawn(false));
        if (p.y < -20) {
          p.y = h + 10;
          if (mode === "sun") p.x = Math.random() * w;
        }
      }
    };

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
  }, [mode]);

  return <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden />;
}

/* ---------------- scene: sky + clouds + particles ---------------- */

export function WeatherScene() {
  const light = useTheme() === "light";
  // clear night until Depok's live weather arrives
  const [index, setIndex] = useState(1);
  const [ready, setReady] = useState(false); // true once the loading screen is gone
  const [visible, setVisible] = useState(true);
  const [live, setLive] = useState<{ temp: number; desc: string } | null>(null);

  const goTo = (next: number) => {
    setVisible(false);
    setTimeout(() => {
      setIndex(next);
      setVisible(true);
    }, FADE_MS);
  };

  // start from Depok's real weather
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(API, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d) => {
        const code = d.current.weather_code;
        setLive({ temp: Math.round(d.current.temperature_2m), desc: describe(code) });
        setIndex(isRain(code) ? 0 : 1);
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

  // dark mode: alternate rain and clear; light mode stays sunny
  useEffect(() => {
    if (!ready || light) return;
    const id = setTimeout(() => goTo((index + 1) % DARK_SCENES.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [index, ready, light]);

  const scene = DARK_SCENES[index];
  const mode: WeatherMode = light ? "sun" : scene.mode;

  return (
    <>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {/* sky tints crossfade */}
        {DARK_SCENES.map((s, i) => (
          <div
            key={s.mode}
            className="absolute inset-0 transition-opacity duration-[900ms]"
            style={{ background: s.sky, opacity: !light && i === index ? 1 : 0 }}
          />
        ))}
        <div
          className="absolute inset-0 transition-opacity duration-[900ms]"
          style={{ background: SUN_SKY, opacity: light ? 1 : 0 }}
        />
        <div className="transition-opacity duration-[900ms]" style={{ opacity: light ? 0.15 : scene.cloud }}>
          <span className="cloud left-[18%] top-[6%] h-24 w-72 [animation-duration:38s]" />
          <span className="cloud left-[52%] top-[18%] h-28 w-96 [animation-duration:46s] [animation-delay:-12s]" />
          <span className="cloud left-[66%] top-[4%] h-24 w-80 [animation-duration:52s] [animation-delay:-30s]" />
          <span className="cloud left-[34%] top-[24%] h-20 w-64 [animation-duration:41s] [animation-delay:-20s]" />
        </div>
        <div className="absolute inset-0 transition-opacity ease-in-out" style={{ opacity: visible ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}>
          <Particles key={mode} mode={mode} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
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
