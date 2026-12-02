"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/useTheme";

// A still ASCII mountain made of code characters: gentle foothills on the left that
// rise into one dramatic peak with a star (Bintang) on top. A small climber takes the
// risk and struggles up it over ~75s, resting along the way, then plants a flag.
// Interactive: characters glow around the cursor, and the climber stops to wave
// when the cursor comes close.

const DENSE = "@#%&8$WMB";
const MID = "{}[]()<>=+*";
const SPARSE = ";:,.'`-~";

const CLIMB_S = 75; // seconds from the foot to the summit
const SUMMIT_S = 6; // celebrating at the top
const FADE_S = 1.5;
const RESTS = [
  { at: 0.3, dur: 4 },
  { at: 0.58, dur: 5 },
  { at: 0.82, dur: 6 },
];
const START = 0.03; // climber's start, as a fraction of width
const PEAK = 0.76; // summit position, as a fraction of width

function hash(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Mountain height (0..1 of the canvas) at horizontal fraction u. Static. */
function front(u: number) {
  const foothills = 0.22 + u * 0.16;
  const d = Math.abs(u - PEAK);
  const peak = d < 0.34 ? 0.46 * Math.pow(1 - d / 0.34, 2.4) : 0;
  const rough = Math.sin(u * 41) * 0.012 + Math.sin(u * 97 + 1.3) * 0.006;
  return Math.min(0.9, foothills + peak + rough);
}
function back(u: number) {
  const range = 0.36 + Math.sin(u * 7.5 + 0.6) * 0.07 + Math.sin(u * 17) * 0.025;
  const d = Math.abs(u - 0.42);
  return range + (d < 0.2 ? 0.16 * (1 - d / 0.2) : 0);
}

/**
 * Timeline: walking speed drops on steep ground (the struggle), plus fixed rests.
 * Returns a function mapping elapsed seconds -> { p (0..1 along the path), resting }.
 */
function buildTimeline() {
  const N = 600;
  const cost: number[] = [];
  for (let i = 0; i < N; i++) {
    const u0 = START + ((PEAK - START) * i) / N;
    const u1 = START + ((PEAK - START) * (i + 1)) / N;
    const steep = Math.max(0, (front(u1) - front(u0)) / (u1 - u0));
    cost.push(1 + steep * 1.6); // steeper = slower
  }
  const restTotal = RESTS.reduce((a, r) => a + r.dur, 0);
  const walkTotal = CLIMB_S - restTotal;
  const sum = cost.reduce((a, c) => a + c, 0);
  const scale = walkTotal / sum;

  const marks: { t: number; p: number; resting: boolean }[] = [{ t: 0, p: 0, resting: false }];
  let t = 0;
  let r = 0;
  for (let i = 0; i < N; i++) {
    t += cost[i] * scale;
    const p = (i + 1) / N;
    marks.push({ t, p, resting: false });
    if (r < RESTS.length && p >= RESTS[r].at) {
      t += RESTS[r].dur;
      marks.push({ t, p, resting: true });
      r++;
    }
  }
  return (time: number) => {
    if (time >= marks[marks.length - 1].t) return { p: 1, resting: false };
    let lo = 0;
    let hi = marks.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (marks[mid].t <= time) lo = mid;
      else hi = mid;
    }
    const a = marks[lo];
    const b = marks[hi];
    if (b.resting) return { p: a.p, resting: true };
    const k = (time - a.t) / Math.max(1e-6, b.t - a.t);
    return { p: a.p + (b.p - a.p) * k, resting: false };
  };
}

export function AsciiTerrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const lightRef = useRef(false);
  lightRef.current = theme === "light";

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;

    const CW = 9;
    const CH = 13;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    const FONT = `${CH - 2}px ui-monospace, SFMono-Regular, Menlo, monospace`;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CW);
      rows = Math.ceil(h / CH);
      ctx.font = FONT;
      ctx.textBaseline = "top";
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: -1e4, y: -1e4, inside: false };
    let glow = 0;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.inside = mouse.x >= 0 && mouse.x <= r.width && mouse.y >= 0 && mouse.y <= r.height;
    };
    window.addEventListener("pointermove", onMove);

    const timeline = buildTimeline();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CYCLE = CLIMB_S + SUMMIT_S + FADE_S;

    // the climber's clock pauses while he waves, so waving never skips ahead
    let clock = 0;
    let lastNow = 0;
    let waving = 0;

    const surfaceY = (u: number) => h - front(u) * rows * CH;

    let raf = 0;
    let lastDraw = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 0;
      lastNow = now;
      if (waving < 0.5 && !reduce) clock = (clock + dt) % CYCLE;
      if (now - lastDraw < 40) return; // ~25fps is plenty
      lastDraw = now;

      const t = now / 1000;
      const light = lightRef.current;
      const inkRGB = light ? "28,28,28" : "235,235,235";
      glow += ((mouse.inside ? 1 : 0) - glow) * 0.12;
      ctx.clearRect(0, 0, w, h);
      ctx.font = FONT;
      ctx.textAlign = "left";

      // ── mountains: distant range (dim) then the main mountain ──
      for (const layer of [1, 0]) {
        for (let x = 0; x < cols; x++) {
          const u = x / cols;
          const top = (layer === 0 ? front(u) : back(u)) * rows;
          for (let r = 0; r < top; r++) {
            const depth = (top - r) / Math.max(top, 1);
            const n = hash(x + layer * 9999, r);
            if (n < depth * 0.32) continue;
            const px = x * CW;
            const py = h - (r + 1) * CH;
            const near =
              glow > 0.01 ? Math.exp(-((px - mouse.x) ** 2 + (py - mouse.y) ** 2) / (2 * 70 ** 2)) * glow : 0;
            const set = depth < 0.1 || near > 0.5 ? DENSE : depth < 0.38 ? MID : SPARSE;
            const flick = !reduce && hash(x, r + Math.floor(t * 1.5)) > 0.992;
            const ch = set[Math.floor(hash(r, x + (flick ? 7 : 0)) * set.length)];
            const base = layer === 0 ? 0.85 : 0.22;
            const a = base * (1 - depth * 0.6) * (flick ? 1.3 : 1) + near * 0.6;
            ctx.fillStyle = `rgba(${inkRGB},${Math.min(a, 0.95)})`;
            ctx.fillText(ch, px, py);
          }
        }
      }

      // ── the climber ──
      const tc = reduce ? CLIMB_S : clock;
      const summit = tc >= CLIMB_S && tc < CLIMB_S + SUMMIT_S;
      const { p, resting } = timeline(Math.min(tc, CLIMB_S));
      const u = START + (PEAK - START) * p;
      const cx = u * w - (p >= 1 ? 8 : 0);
      const cy = surfaceY(u);
      const du = 0.004;
      const slope = Math.atan2(surfaceY(u + du) - surfaceY(u - du), 2 * du * w); // negative uphill
      const steep = Math.min(1, Math.max(0, -slope / 1.1));
      const fadeIn = reduce ? 1 : Math.min(1, tc / 1);
      const fadeOut = tc > CLIMB_S + SUMMIT_S ? Math.max(0, 1 - (tc - CLIMB_S - SUMMIT_S) / FADE_S) : 1;
      const alpha = fadeIn * fadeOut;

      // wave at the visitor when the cursor comes close
      const dist = Math.hypot(mouse.x - cx, mouse.y - (cy - 24));
      waving += ((mouse.inside && dist < 70 && !summit ? 1 : 0) - waving) * 0.15;
      const isWaving = waving > 0.5;

      if (alpha > 0.01) {
        const ink = light ? "#141414" : "#f5f5f5";
        const bgRGB = light ? "246,246,243" : "10,10,10";
        ctx.save();
        const halo = ctx.createRadialGradient(cx, cy - 18, 2, cx, cy - 18, 34);
        halo.addColorStop(0, `rgba(${bgRGB},${0.92 * alpha})`);
        halo.addColorStop(1, `rgba(${bgRGB},0)`);
        ctx.fillStyle = halo;
        ctx.fillRect(cx - 40, cy - 58, 80, 72);

        ctx.translate(cx, cy);
        ctx.scale(1.35, 1.35);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = ink;
        ctx.fillStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const walking = !summit && !resting && !isWaving && !reduce;
        const cadence = 5.2 - steep * 2.6; // slower steps on steep ground
        const stride = 0.55 - steep * 0.25; // shorter steps too
        const ph = t * cadence;
        const swing = walking ? Math.sin(ph) * stride : 0;
        const breathe = resting ? Math.sin(t * 3.2) * 0.8 : 0;
        const bob = walking ? Math.abs(Math.sin(ph)) * -0.8 : 0;

        // lean forward into the slope; bent right over when resting
        const lean = summit || isWaving ? 0 : resting ? 0.85 : 0.18 + steep * 0.45;
        const hip = { x: 0, y: -12 + bob + (resting ? 1.5 : 0) };
        const L = 9.5;
        const sh = { x: hip.x + Math.sin(lean) * L, y: hip.y - Math.cos(lean) * L + breathe };
        const head = { x: sh.x + Math.sin(lean) * 4.2, y: sh.y - Math.cos(lean) * 4.2 };

        const leg = (a: number, back: boolean) => {
          const knee = {
            x: hip.x + Math.sin(a) * 5 + (resting ? 2 : steep * 1.5),
            y: hip.y + 5.5 - (back ? 0 : steep * 1.2),
          };
          const foot = { x: hip.x + Math.sin(a) * 8.5, y: 0 };
          ctx.beginPath();
          ctx.moveTo(hip.x, hip.y);
          ctx.lineTo(knee.x, knee.y);
          ctx.lineTo(foot.x, foot.y);
          ctx.stroke();
          return knee;
        };
        const kneeA = leg(swing, false);
        leg(-swing, true);

        ctx.beginPath();
        ctx.moveTo(hip.x, hip.y);
        ctx.lineTo(sh.x, sh.y);
        ctx.stroke();
        // backpack
        ctx.save();
        ctx.fillStyle = light ? "#f6f6f3" : "#0a0a0a";
        ctx.translate((hip.x + sh.x) / 2, (hip.y + sh.y) / 2);
        ctx.rotate(lean);
        ctx.beginPath();
        ctx.roundRect(-6.5, -4.5, 4.5, 8, 1.5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        if (summit) {
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(sh.x - 5, sh.y - 8 + Math.sin(t * 5) * 0.8);
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(sh.x + 5, sh.y - 8 - Math.sin(t * 5) * 0.8);
        } else if (isWaving) {
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(sh.x - 2, sh.y + 8);
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(sh.x + 5 + Math.sin(t * 12) * 2, sh.y - 7);
        } else if (resting) {
          // hands on knees, catching breath
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(kneeA.x + 1, kneeA.y - 1);
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(kneeA.x - 1, kneeA.y);
        } else {
          // arms swing; on steep ground they reach forward toward the slope
          const reach = steep * 4;
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(sh.x + 3 + reach - swing * 4, sh.y + 7 - reach * 0.4);
          ctx.moveTo(sh.x, sh.y + 1);
          ctx.lineTo(sh.x + 1 + reach * 0.6 + swing * 4, sh.y + 7);
        }
        ctx.stroke();

        if (summit) {
          const fx = 11;
          ctx.beginPath();
          ctx.moveTo(fx, 0);
          ctx.lineTo(fx, -30);
          ctx.stroke();
          const wave = Math.sin(t * 6) * 1.5;
          ctx.beginPath();
          ctx.moveTo(fx, -30);
          ctx.lineTo(fx + 11, -26 + wave);
          ctx.lineTo(fx, -22);
          ctx.closePath();
          ctx.fill();
        }
        if (resting && !reduce) {
          const puff = (t * 0.8) % 1;
          ctx.globalAlpha = alpha * (1 - puff) * 0.6;
          ctx.beginPath();
          ctx.arc(head.x + 5 + puff * 6, head.y - 1 - puff * 5, 1 + puff * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // ── the star on the summit: shines when he makes it ──
      const peakX = PEAK * w;
      const peakY = surfaceY(PEAK);
      const tw = summit ? 1 : 0.6 + 0.4 * Math.sin(t * 2.4);
      const big = summit ? 1.6 + 0.15 * Math.sin(t * 8) : 1;
      ctx.save();
      ctx.shadowColor = light ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.9)";
      ctx.shadowBlur = summit ? 20 : 8;
      ctx.fillStyle = light ? `rgba(20,20,20,${tw})` : `rgba(255,255,255,${tw})`;
      ctx.font = `${Math.round((CH + 8) * big)}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.fillText("✦", peakX, peakY - 40 - (big - 1) * 14);
      ctx.restore();
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="block h-[360px] w-full [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)] sm:h-[460px]"
    />
  );
}
