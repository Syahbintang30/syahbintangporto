"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/useTheme";

/** rain for dark mode, soft shine for light mode */
export type WeatherMode = "rain" | "shine";

const RAIN_SKY = "radial-gradient(ellipse at top,#1a2130 0%,#000 70%)";
const SHINE_SKY = "radial-gradient(ellipse 75% 65% at 85% 0%,#f4eee1 0%,#f6f3ea 35%,#f6f6f3 75%)";

const FADE_MS = 900;

// Depok, West Java — shown as the live weather chip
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

    const count = { rain: 260, shine: 40 }[mode];
    const spawn = (init: boolean): P => ({
      x: Math.random() * (w + 300),
      y: init ? Math.random() * h : -20,
      z: Math.random() * 0.8 + 0.2,
      t: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.15 + 0.05),
    });
    const ps = Array.from({ length: count }, () => spawn(true));
    if (mode === "shine") ps.forEach((p) => (p.x = Math.random() * w));

    // a four-point glint, like light catching a surface
    const glint = (x: number, y: number, r: number, a: number) => {
      ctx.fillStyle = `rgba(176,150,98,${a})`;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.6);
      g.addColorStop(0, `rgba(205,185,140,${a * 0.5})`);
      g.addColorStop(1, "rgba(205,185,140,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.6, 0, Math.PI * 2);
      ctx.fill();
    };

    // soft light from the top-right: a gentle bloom and a few wide, swaying beams (no sun disc)
    let time = 0;
    const drawLight = () => {
      const sx = w * 0.88;
      const sy = -h * 0.15;
      const r = Math.max(w, h) * 0.75;
      const breathe = 0.85 + 0.15 * Math.sin(time * 0.5);

      const bloom = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 0.7);
      bloom.addColorStop(0, `rgba(232,214,176,${0.28 * breathe})`);
      bloom.addColorStop(0.4, `rgba(236,222,190,${0.1 * breathe})`);
      bloom.addColorStop(1, "rgba(236,222,190,0)");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, h);

      const beams = [
        { a: 2.05, wd: 0.07, sp: 0.21 },
        { a: 2.35, wd: 0.05, sp: 0.17 },
        { a: 2.6, wd: 0.09, sp: 0.13 },
        { a: 2.9, wd: 0.05, sp: 0.19 },
      ];
      ctx.save();
      ctx.translate(sx, sy);
      for (const b of beams) {
        const ang = b.a + Math.sin(time * b.sp) * 0.04;
        const alpha = 0.07 + 0.045 * Math.sin(time * b.sp * 2 + b.a);
        const g = ctx.createLinearGradient(0, 0, Math.cos(ang) * r * 1.4, Math.sin(ang) * r * 1.4);
        g.addColorStop(0, `rgba(226,206,162,${alpha})`);
        g.addColorStop(1, "rgba(226,206,162,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r * 1.4, ang - b.wd, ang + b.wd);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    const frame = () => {
      time += 1 / 60;
      ctx.clearRect(0, 0, w, h);
      if (mode === "shine") drawLight();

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
        } else {
          // shine: glints that slowly twinkle while drifting upward
          p.t += 0.012 + 0.01 * p.z;
          p.x += p.vx * 0.5;
          p.y += p.vy * 0.6;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          const tw = Math.max(0, Math.sin(p.t));
          glint(p.x, p.y, (3 + 6 * p.z) * (0.6 + 0.4 * tw), tw * tw * (0.4 + 0.45 * p.z));
        }
        if (p.y > h + 20 || p.x < -60) Object.assign(p, spawn(false));
        if (p.y < -20) {
          p.y = h + 10;
          if (mode === "shine") p.x = Math.random() * w;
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
  const [live, setLive] = useState<{ temp: number; desc: string } | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(API, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d) => setLive({ temp: Math.round(d.current.temperature_2m), desc: describe(d.current.weather_code) }))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const fade = { transitionDuration: `${FADE_MS}ms` };

  return (
    <>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {/* sky tints crossfade with the theme */}
        <div className="absolute inset-0 transition-opacity" style={{ ...fade, background: RAIN_SKY, opacity: light ? 0 : 1 }} />
        <div className="absolute inset-0 transition-opacity" style={{ ...fade, background: SHINE_SKY, opacity: light ? 1 : 0 }} />
        <div className="transition-opacity" style={{ ...fade, opacity: light ? 0.15 : 0.6 }}>
          <span className="cloud left-[18%] top-[6%] h-24 w-72 [animation-duration:38s]" />
          <span className="cloud left-[52%] top-[18%] h-28 w-96 [animation-duration:46s] [animation-delay:-12s]" />
          <span className="cloud left-[66%] top-[4%] h-24 w-80 [animation-duration:52s] [animation-delay:-30s]" />
          <span className="cloud left-[34%] top-[24%] h-20 w-64 [animation-duration:41s] [animation-delay:-20s]" />
        </div>
        <Particles key={light ? "shine" : "rain"} mode={light ? "shine" : "rain"} />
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
