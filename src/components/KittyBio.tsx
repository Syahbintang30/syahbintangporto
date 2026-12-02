"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A rigged black cat that lives on top of the intro line.
 *
 * Built from real cat behaviour:
 *  - walk: lateral-sequence gait (hind L, fore L, hind R, fore R), planted paws, steady head,
 *    tail up with a curled tip (relaxed and friendly)
 *  - sit, groom (lick paw, wipe face), sniff the ground, stretch, loaf and doze off
 *  - "knock it off the table": sits by a word, taps it a few times, then swipes it off
 *  - hunt: crouch, creep, wiggle, pounce on a word
 *  - when you hover: turns to look at you and slow-blinks; keep moving the cursor to pet it,
 *    it squints, purrs and kneads
 *
 * The cat is drawn every frame from a skeleton (spine, two-bone legs with IK, segmented tail).
 * The real text stays readable to screen readers.
 */

type Part = { text: string; target?: boolean; strong?: boolean };
type WordFx = { phase: "tap" | "crack" | "fall" | "return" | "normal"; seed: number };

type Pose = {
  hipY: number;
  shY: number;
  shX: number;
  headX: number;
  headY: number;
  tilt: number;
  haunch: number;
  lie: number;
  frontFootX: number;
  hindFootX: number;
  tailBase: number;
  tailCurl: number;
  tailSway: number;
};

const P_STAND: Pose = { hipY: 17, shY: 18, shX: 30, headX: 8, headY: 11, tilt: 0, haunch: 0, lie: 0, frontFootX: 1, hindFootX: 1, tailBase: -100, tailCurl: 7, tailSway: 6 };
const POSES: Record<string, Pose> = {
  stand: P_STAND,
  sit: { hipY: 5, shY: 22, shX: 17, headX: 6, headY: 12, tilt: -4, haunch: 1, lie: 0, frontFootX: 3, hindFootX: 12, tailBase: 125, tailCurl: -12, tailSway: 2 },
  look: { hipY: 5, shY: 21, shX: 18, headX: 8, headY: 7, tilt: 24, haunch: 1, lie: 0, frontFootX: 3, hindFootX: 12, tailBase: 130, tailCurl: -12, tailSway: 4 },
  sniff: { ...P_STAND, headX: 11, headY: 1, tilt: 28, tailBase: -95, tailCurl: 6, tailSway: 4 },
  crouch: { hipY: 11, shY: 8, shX: 31, headX: 9, headY: 4, tilt: 6, haunch: 0.3, lie: 0, frontFootX: 4, hindFootX: -2, tailBase: 172, tailCurl: 1, tailSway: 3 },
  leap: { hipY: 14, shY: 16, shX: 33, headX: 9, headY: 7, tilt: 4, haunch: 0, lie: 0, frontFootX: 12, hindFootX: -11, tailBase: 176, tailCurl: 0, tailSway: 1 },
  stretch: { hipY: 19, shY: 7, shX: 30, headX: 10, headY: 3, tilt: -12, haunch: 0, lie: 0, frontFootX: 14, hindFootX: -1, tailBase: -78, tailCurl: 3, tailSway: 3 },
  loaf: { hipY: 6, shY: 6.5, shX: 30, headX: 7, headY: 8, tilt: 6, haunch: 0.6, lie: 1, frontFootX: 2, hindFootX: 4, tailBase: 168, tailCurl: -14, tailSway: 1 },
};

const SCALE = 1.3; // drawing scale of the rig
const SPEED = 24 * SCALE; // px/s, a calm walk
const GAIT_T = 0.95; // seconds per stride cycle
const STRIDE = 13;
const STANCE = 0.62; // fraction of the cycle a paw is on the ground

const FUR = "#15161e";
const FUR_FAR = "#0b0b10";
const EAR = "#6a5a9c";

function rand(seed: number) {
  const x = Math.sin(seed * 9301.17) * 43758.5453;
  return x - Math.floor(x);
}
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

type V = { x: number; y: number };

/** Two-bone IK: returns the knee/elbow position, bending backwards (toward -x). */
function ik(a: V, t: V, l1: number, l2: number): V {
  const dx = t.x - a.x;
  const dy = t.y - a.y;
  const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.01, l1 + l2 - 0.01);
  const base = Math.atan2(dy, dx);
  const off = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const k1 = { x: a.x + Math.cos(base + off) * l1, y: a.y + Math.sin(base + off) * l1 };
  const k2 = { x: a.x + Math.cos(base - off) * l1, y: a.y + Math.sin(base - off) * l1 };
  return k1.x < k2.x ? k1 : k2;
}

/** Smooth closed path through points (Catmull-Rom to cubic Bezier). */
function smooth(pts: V[]) {
  const n = pts.length;
  let d = `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    d += ` C${(p1.x + (p2.x - p0.x) / 6).toFixed(2)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(2)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(2)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(2)} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d + " Z";
}

/** Gait offset for one paw at cycle position c (0..1). */
function step(c: number) {
  c = ((c % 1) + 1) % 1;
  if (c < STANCE) return { dx: STRIDE / 2 - STRIDE * (c / STANCE), lift: 0 };
  const s = (c - STANCE) / (1 - STANCE);
  return { dx: -STRIDE / 2 + STRIDE * ease(s), lift: Math.sin(Math.PI * s) * 4 };
}

type Frame = {
  x: number;
  ground: number;
  lift: number;
  dirVis: number;
  pose: Pose;
  walk: number;
  gait: number;
  t: number;
  eye: number;
  face: number;
  purr: boolean;
  knead: boolean;
  tap: number;
  tapReach: number;
  groom: number;
  wiggle: number;
  sleeping: boolean;
};

function CatRig({ f }: { f: Frame }) {
  const P = f.pose;
  const t = f.t;
  const breathe = Math.sin(t * (f.sleeping ? 1.6 : 2.4)) * (f.sleeping ? 0.7 : 0.35);
  const purrJ = f.purr ? Math.sin(t * 70) * 0.35 : 0;
  const H: V = { x: 0, y: -P.hipY + f.wiggle };
  const S: V = { x: P.shX, y: -P.shY - breathe };
  const len = Math.hypot(S.x - H.x, S.y - H.y) || 1;
  const u: V = { x: (S.x - H.x) / len, y: (S.y - H.y) / len };
  const n: V = { x: u.y, y: -u.x }; // the "up" side of the spine
  const at = (p: V, a: number, b: number): V => ({ x: p.x + u.x * a + n.x * b, y: p.y + u.y * a + n.y * b });
  const mid: V = { x: (H.x + S.x) / 2, y: (H.y + S.y) / 2 };

  // legs
  const jH = at(H, 1.5, -2);
  const jS = at(S, -1, -3.5);
  const leg = (phase: number, front: boolean) => {
    const g = step(f.gait + phase);
    const base = front ? S.x + P.frontFootX : H.x + P.hindFootX;
    return { x: base + g.dx * f.walk, y: -g.lift * f.walk };
  };
  const nH = leg(0, false);
  let nF = leg(0.25, true);
  const fH = leg(0.5, false);
  let fF = leg(0.75, true);
  const C: V = { x: S.x + P.headX, y: S.y - P.headY };
  if (f.tap > 0) nF = { x: lerp(nF.x, S.x + f.tapReach, f.tap), y: lerp(nF.y, -8, f.tap) };
  if (f.groom > 0) nF = { x: lerp(nF.x, C.x + 3, f.groom), y: lerp(nF.y, C.y + 6, f.groom) };
  if (f.knead) {
    nF = { ...nF, y: nF.y - Math.max(0, Math.sin(t * 6)) * 2.2 };
    fF = { ...fF, y: fF.y - Math.max(0, Math.sin(t * 6 + Math.PI)) * 2.2 };
  }
  const drawLeg = (a: V, foot: V, l1: number, l2: number, color: string, alpha = 1) => {
    if (alpha <= 0.02) return null;
    const k = ik(a, foot, l1, l2);
    return (
      <g opacity={alpha}>
        <path d={`M${a.x} ${a.y} L${k.x} ${k.y}`} stroke={color} strokeWidth="5" strokeLinecap="round" />
        <path d={`M${k.x} ${k.y} L${foot.x} ${foot.y}`} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx={foot.x + 1.6} cy={foot.y - 0.4} rx="2.8" ry="1.6" fill={color} />
      </g>
    );
  };

  // body
  const body = smooth([
    at(H, -6, 1.5),
    at(H, -1, 6.5),
    { x: mid.x + n.x * 5.6, y: mid.y + n.y * 5.6 },
    at(S, 0, 6.8),
    at(S, 5.5, 0.5),
    at(S, 3.5, -5.5),
    { x: mid.x - n.x * 5.4, y: mid.y - n.y * 5.4 },
    at(H, 2, -5.5),
  ]);

  // tail: segmented, from the rump
  const tailPts: V[] = [];
  let p = at(H, -4.5, 3.5);
  tailPts.push(p);
  for (let i = 0; i < 11; i++) {
    const a = ((P.tailBase + i * P.tailCurl + P.tailSway * Math.sin(t * 2.2 - i * 0.45) * (i / 11)) * Math.PI) / 180;
    p = { x: p.x + Math.cos(a) * 3, y: Math.min(-0.8, p.y + Math.sin(a) * 3) };
    tailPts.push(p);
  }
  const tailD = tailPts.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(2)} ${q.y.toFixed(2)}`).join(" ");

  const eyeRy = (r: number) => r * Math.max(0.08, f.eye);
  const side = 1 - f.face;
  const neckA = at(S, 1, 3);
  const frontLegAlpha = f.groom > 0.05 ? 1 : 1 - P.lie;

  return (
    <g transform={`translate(0 ${purrJ})`}>
      {drawLeg(jH, { x: fH.x + 1, y: fH.y }, 10.5, 10, FUR_FAR, 1 - P.haunch)}
      {drawLeg(jS, { x: fF.x + 1, y: fF.y }, 9.5, 9.5, FUR_FAR, 1 - P.lie)}
      <path d={tailD} stroke={FUR} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={body} fill="url(#kc-fur)" stroke="var(--cat-rim)" strokeWidth="0.8" />
      {P.haunch > 0.02 && (
        <g opacity={P.haunch}>
          <ellipse cx={H.x + 3} cy={H.y + 1} rx="8" ry="6.4" fill="url(#kc-fur)" stroke="var(--cat-rim)" strokeWidth="0.8" />
          <ellipse cx={H.x + P.hindFootX + 1} cy={-1.2} rx="3.4" ry="1.7" fill={FUR} />
        </g>
      )}
      {drawLeg(jH, nH, 10.5, 10, FUR, 1 - P.haunch)}
      {drawLeg(jS, nF, 9.5, 9.5, FUR, frontLegAlpha)}
      <path d={`M${neckA.x} ${neckA.y} L${C.x - 2} ${C.y + 3}`} stroke={FUR} strokeWidth="8.5" strokeLinecap="round" />

      {/* side head */}
      <g opacity={side} transform={`rotate(${P.tilt} ${C.x} ${C.y})`}>
        <path d={`M${C.x + 0.5} ${C.y - 5} L${C.x + 3} ${C.y - 15} L${C.x + 6.5} ${C.y - 4} Z`} fill={FUR_FAR} />
        <path d={`M${C.x - 6} ${C.y - 4} L${C.x - 4} ${C.y - 15.5} L${C.x + 1} ${C.y - 6} Z`} fill={FUR} stroke="var(--cat-rim)" strokeWidth="0.7" />
        <path d={`M${C.x - 4.6} ${C.y - 6} L${C.x - 3.8} ${C.y - 12.5} L${C.x - 0.6} ${C.y - 6.6} Z`} fill={EAR} opacity="0.85" />
        <ellipse cx={C.x} cy={C.y} rx="8.6" ry="7.6" fill="url(#kc-fur)" stroke="var(--cat-rim)" strokeWidth="0.8" />
        <ellipse cx={C.x + 6} cy={C.y + 2.4} rx="3.6" ry="3" fill={FUR} />
        <ellipse cx={C.x + 8.1} cy={C.y - 1.2} rx="1.5" ry={eyeRy(2.5)} fill="url(#kc-eye)" />
        <ellipse cx={C.x + 3.2} cy={C.y - 1} rx="3" ry={eyeRy(3.1)} fill="url(#kc-eye)" />
        {f.eye > 0.3 && (
          <>
            <ellipse cx={C.x + 3.9} cy={C.y - 0.8} rx="1.5" ry={eyeRy(2.2)} fill={FUR_FAR} />
            <circle cx={C.x + 4.6} cy={C.y - 2.2} r="0.75" fill="#fff" />
          </>
        )}
        <path d={`M${C.x + 9} ${C.y + 1.3} l1.1 0.4 l-0.9 0.9 Z`} fill="#d98f9f" />
        <path d={`M${C.x + 7} ${C.y + 3} L${C.x + 18} ${C.y + 1} M${C.x + 7} ${C.y + 4} L${C.x + 18} ${C.y + 5}`} stroke="rgba(255,255,255,0.45)" strokeWidth="0.4" />
      </g>

      {/* front-facing head: looking at you */}
      {f.face > 0.02 && (
        <g opacity={f.face} transform={`rotate(${f.purr ? Math.sin(t * 3) * 6 : 0} ${C.x} ${C.y})`}>
          <path d={`M${C.x - 8} ${C.y - 2} L${C.x - 8} ${C.y - 15} L${C.x - 1.5} ${C.y - 7} Z`} fill={FUR} stroke="var(--cat-rim)" strokeWidth="0.7" />
          <path d={`M${C.x + 8} ${C.y - 2} L${C.x + 8} ${C.y - 15} L${C.x + 1.5} ${C.y - 7} Z`} fill={FUR} stroke="var(--cat-rim)" strokeWidth="0.7" />
          <path d={`M${C.x - 7} ${C.y - 5} L${C.x - 7} ${C.y - 12} L${C.x - 3} ${C.y - 7} Z`} fill={EAR} opacity="0.85" />
          <path d={`M${C.x + 7} ${C.y - 5} L${C.x + 7} ${C.y - 12} L${C.x + 3} ${C.y - 7} Z`} fill={EAR} opacity="0.85" />
          <ellipse cx={C.x} cy={C.y} rx="9" ry="8" fill="url(#kc-fur)" stroke="var(--cat-rim)" strokeWidth="0.8" />
          {f.eye < 0.45 ? (
            <g stroke="#FACC15" strokeWidth="1" strokeLinecap="round" fill="none">
              <path d={`M${C.x - 5.6} ${C.y - 0.6} q2 ${f.purr ? -1.6 : 1.2} 4 0`} />
              <path d={`M${C.x + 1.6} ${C.y - 0.6} q2 ${f.purr ? -1.6 : 1.2} 4 0`} />
            </g>
          ) : (
            <g>
              <ellipse cx={C.x - 3.6} cy={C.y - 0.8} rx="2.9" ry={eyeRy(3.1)} fill="url(#kc-eye)" />
              <ellipse cx={C.x + 3.6} cy={C.y - 0.8} rx="2.9" ry={eyeRy(3.1)} fill="url(#kc-eye)" />
              <ellipse cx={C.x - 3.4} cy={C.y - 0.4} rx="1.4" ry={eyeRy(2.3)} fill={FUR_FAR} />
              <ellipse cx={C.x + 3.4} cy={C.y - 0.4} rx="1.4" ry={eyeRy(2.3)} fill={FUR_FAR} />
              <circle cx={C.x - 2.6} cy={C.y - 1.9} r="0.7" fill="#fff" />
              <circle cx={C.x + 4.4} cy={C.y - 1.9} r="0.7" fill="#fff" />
            </g>
          )}
          <path d={`M${C.x - 0.9} ${C.y + 2.6} h1.8 l-0.9 1 Z`} fill="#d98f9f" />
          <path d={`M${C.x - 1.8} ${C.y + 4.6} q0.9 0.8 1.8 0 q0.9 0.8 1.8 0`} stroke={FUR_FAR} strokeWidth="0.6" fill="none" />
          <path
            d={`M${C.x - 4} ${C.y + 3} L${C.x - 15} ${C.y + 1.5} M${C.x - 4} ${C.y + 4} L${C.x - 15} ${C.y + 5} M${C.x + 4} ${C.y + 3} L${C.x + 15} ${C.y + 1.5} M${C.x + 4} ${C.y + 4} L${C.x + 15} ${C.y + 5}`}
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="0.4"
          />
        </g>
      )}
    </g>
  );
}

/* behaviour + text */

export function KittyBio({ parts }: { parts: Part[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [enabled, setEnabled] = useState(false);
  const [frame, setFrame] = useState<Frame | null>(null);
  const [fx, setFx] = useState<Record<number, WordFx>>({});
  const [box, setBox] = useState({ w: 0, ground: 0 });

  const hover = useRef(false);
  const hoverStart = useRef(0);
  const lastPet = useRef(0);
  const [hearts, setHearts] = useState<{ id: number; dx: number; s: number }[]>([]);
  const purring = frame?.purr ?? false;

  // little yellow hearts float up while it's being petted
  useEffect(() => {
    if (!purring) return;
    const spawn = () => {
      const id = Math.random();
      setHearts((h) => [...h.slice(-6), { id, dx: (Math.random() - 0.5) * 22, s: 0.8 + Math.random() * 0.5 }]);
      setTimeout(() => setHearts((h) => h.filter((k) => k.id !== id)), 1300);
    };
    spawn();
    const iv = setInterval(spawn, 340);
    return () => clearInterval(iv);
  }, [purring]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);

    let x = 70 + Math.random() * 60;
    let dir = 1;
    let dirVis = 1;
    let state = "walk";
    let st0 = performance.now();
    let dur = 4 + Math.random() * 2;
    const pose: Pose = { ...P_STAND };
    let walk = 0;
    let gait = 0;
    let eye = 1;
    let face = 0;
    let flipped = false;
    let fired = new Set<string>();
    let targetWord = -1;
    let pounceDist = 40;
    let groomThisSit = false;
    const holes = new Set<number>(); // words whose letters have fallen: a gap in the "ground"
    let jumpFrom = 0;
    let jumpTo = 0;
    let crouchDur = 0.6;
    let slip = false;
    let nextBlink = performance.now() + 2500;
    let blinkUntil = 0;
    let nextSlowBlink = 0;
    const plan = new Map<number, "knock" | "stalk">();
    const cooldown = new Map<number, number>();
    const timers: ReturnType<typeof setTimeout>[] = [];
    let last = performance.now();

    const go = (name: string, d: number) => {
      state = name;
      st0 = performance.now();
      dur = d;
      flipped = false;
      fired = new Set();
      if (name === "sit") groomThisSit = Math.random() < 0.55;
    };
    const once = (key: string) => {
      if (fired.has(key)) return false;
      fired.add(key);
      return true;
    };
    const tapWord = (i: number) => {
      const seed = Math.random() * 1000;
      setFx((f) => ({ ...f, [i]: { phase: "tap", seed } }));
      timers.push(setTimeout(() => setFx((f) => (f[i]?.phase === "tap" ? { ...f, [i]: { phase: "normal", seed } } : f)), 170));
    };
    const breakWord = (i: number) => {
      const seed = Math.random() * 1000;
      setFx((f) => ({ ...f, [i]: { phase: "crack", seed } }));
      timers.push(
        setTimeout(() => {
          holes.add(i);
          setFx((f) => ({ ...f, [i]: { phase: "fall", seed } }));
        }, 380)
      );
      timers.push(setTimeout(() => setFx((f) => ({ ...f, [i]: { phase: "return", seed } })), 3400));
      timers.push(setTimeout(() => holes.delete(i), 3400 + 500)); // ground is back once the letters land
      timers.push(
        setTimeout(() => {
          holes.delete(i);
          setFx((f) => ({ ...f, [i]: { phase: "normal", seed } }));
        }, 4700)
      );
    };
    const pickIdle = () => {
      const r = Math.random();
      if (r < 0.32) go("sit", 4 + Math.random() * 3);
      else if (r < 0.5) go("sniff", 1.6 + Math.random());
      else if (r < 0.64) go("stretch", 2.4);
      else if (r < 0.76) go("loaf", 7 + Math.random() * 4);
      else go("walk", 3 + Math.random() * 3);
    };

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      const el = boxRef.current;
      if (!el) return;
      const W = el.clientWidth;
      const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
      if (!words.length) return;
      const firstTop = Math.min(...words.map((w) => w.offsetTop));
      const ground = firstTop + 7;
      setBox((b) => (b.w === W && b.ground === ground ? b : { w: W, ground }));
      const minX = 60;
      const maxX = Math.max(minX + 60, W - 66);

      // gaps left by fallen words on the cat's line
      const gaps = [...holes]
        .map((i) => wordRefs.current[i])
        .filter((w): w is HTMLSpanElement => !!w && w.offsetTop === firstTop)
        .map((w) => ({ l: w.offsetLeft - 3, r: w.offsetLeft + w.offsetWidth + 3 }));
      const inGap = (px: number) => gaps.find((g) => px > g.l && px < g.r);
      const reach = SCALE * (pose.shX + pose.frontFootX); // hip to front paw
      const hindX = x + dir * SCALE * 1;
      const frontX = x + dir * reach;
      // where the hip must land so every paw is past the gap(s) in direction d
      const landing = (g: { l: number; r: number }, d: number) => {
        let to = d > 0 ? g.r + 6 : g.l - 6;
        for (let k = 0; k < 3; k++) {
          const front = to + d * reach;
          const next = inGap(to) ?? inGap(front);
          if (!next) break;
          to = d > 0 ? next.r + 6 : next.l - 6;
        }
        return to;
      };
      const startJump = (to: number, crouch: number, slipping: boolean) => {
        jumpFrom = x;
        jumpTo = to;
        crouchDur = crouch;
        slip = slipping;
        go("gapjump", 0);
      };

      // the ground gave way under its paws: slip a little, then hop to solid ground
      if (state !== "gapjump") {
        const under = inGap(hindX) ?? inGap(frontX) ?? inGap((hindX + frontX) / 2);
        if (under) {
          let to = landing(under, dir);
          if (to < minX - 10 || to > maxX + 10) {
            dir = -dir;
            to = landing(under, dir);
          }
          startJump(to, 0.22, true);
        }
      }

      // hovering always wins
      if (hover.current && state !== "pet" && state !== "gapjump") go("pet", 0);
      if (!hover.current && state === "pet") go("sit", 1.6);
      const age = (now - st0) / 1000;

      let target: Pose = POSES.stand;
      let walkT = 0;
      let speedF = 1;
      let faceT = 0;
      let eyeT = 1;
      let purr = false;
      let knead = false;
      let tap = 0;
      let tapReach = 10;
      let groom = 0;
      let wiggle = 0;
      let lift = 0;
      let sleeping = false;
      let poseK = 7;

      switch (state) {
        case "walk": {
          walkT = 1;
          if (dir > 0 && x >= maxX) go("turn", 0.7);
          else if (dir < 0 && x <= minX) go("turn", 0.7);
          const edgeGap = gaps.find((g) => (dir > 0 ? g.l - frontX > -2 && g.l - frontX < 5 : frontX - g.r > -2 && frontX - g.r < 5));
          if (edgeGap && state === "walk") {
            const to = landing(edgeGap, dir);
            if (to > maxX + 8 || to < minX - 8) go("turn", 0.7);
            else startJump(to, 0.9, false); // look, wiggle, jump
            break;
          }
          const head = x + dir * 40 * SCALE;
          for (let i = 0; i < parts.length; i++) {
            const w = wordRefs.current[i];
            if (!parts[i].target || !w || w.offsetTop !== firstTop) continue;
            if ((cooldown.get(i) ?? 0) > now) continue;
            const ahead = dir > 0 ? w.offsetLeft - head : head - (w.offsetLeft + w.offsetWidth);
            if (ahead < -4 || ahead > 75) continue;
            if (!plan.has(i)) plan.set(i, Math.random() < 0.6 ? "knock" : "stalk");
            if (plan.get(i) === "stalk" && ahead > 38) {
              targetWord = i;
              pounceDist = ahead - 6 + w.offsetWidth * 0.4;
              cooldown.set(i, now + 16000);
              plan.delete(i);
              go("stalk", 2.6);
              break;
            }
            if (ahead <= 3) {
              targetWord = i;
              cooldown.set(i, now + 16000);
              plan.delete(i);
              go("knock", 4.6);
              break;
            }
          }
          if (state === "walk" && age > dur) pickIdle();
          break;
        }
        case "turn":
          if (age > 0.2 && !flipped) {
            dir = -dir;
            flipped = true;
          }
          if (age > dur) go("walk", 3 + Math.random() * 3);
          break;
        case "sit": {
          target = POSES.sit;
          if (groomThisSit && age > 1.2 && age < 4) {
            // lick the paw, then wipe the face
            groom = ease(clamp((age - 1.2) / 0.4, 0, 1)) * (1 - ease(clamp((age - 3.6) / 0.4, 0, 1)));
            target = { ...POSES.sit, tilt: 14 + Math.sin(age * 9) * 6, headY: 10 };
          }
          if (age > dur) go("walk", 3 + Math.random() * 3);
          break;
        }
        case "sniff":
          target = { ...POSES.sniff, tilt: POSES.sniff.tilt + Math.sin(age * 12) * 3 };
          if (age > dur) go("walk", 2 + Math.random() * 3);
          break;
        case "stretch":
          target = age < dur - 0.7 ? POSES.stretch : POSES.stand;
          poseK = 4;
          if (age > dur) go("walk", 3 + Math.random() * 3);
          break;
        case "loaf":
          target = POSES.loaf;
          poseK = 3;
          eyeT = age > 1.8 ? 0 : 0.5;
          sleeping = age > 2.2;
          if (age > dur) go("stretch", 2.6); // wakes up with a stretch
          break;
        case "knock": {
          // sit by the word, look at it, tap it a few times, then swipe it off
          target = POSES.look;
          [1.0, 1.7, 2.4].forEach((ts, k) => {
            if (age >= ts && age < ts + 0.3) {
              tap = Math.sin((Math.PI * (age - ts)) / 0.3);
              if (age > ts + 0.15 && once(`tap${k}`) && targetWord >= 0) tapWord(targetWord);
            }
          });
          if (age >= 3.1 && age < 3.45) {
            tap = Math.sin((Math.PI * (age - 3.1)) / 0.35);
            tapReach = 15;
            if (age > 3.25 && once("swipe") && targetWord >= 0) breakWord(targetWord);
          }
          if (age > 3.45) target = { ...POSES.look, tilt: 34, headY: 5 }; // watches it fall
          if (age > dur) go("walk", 3 + Math.random() * 2);
          break;
        }
        case "gapjump": {
          const gap = Math.abs(jumpTo - jumpFrom);
          const leapDur = 0.34 + gap * 0.004;
          if (age < crouchDur) {
            // judging the distance (or slipping as the ground goes)
            target = POSES.crouch;
            poseK = slip ? 14 : 8;
            if (slip) lift = -Math.min(3, age * 20);
            else if (age > crouchDur - 0.45) wiggle = Math.sin(age * 30) * 1.1;
          } else if (age < crouchDur + leapDur) {
            const pr = (age - crouchDur) / leapDur;
            target = POSES.leap;
            poseK = 18;
            x = lerp(jumpFrom, jumpTo, pr);
            lift = Math.sin(Math.PI * pr) * (9 + gap * 0.16);
          } else if (age < crouchDur + leapDur + 0.22) {
            x = jumpTo; // land and absorb
            target = POSES.crouch;
            poseK = 12;
          } else {
            go("walk", 2 + Math.random() * 3);
          }
          break;
        }
        case "stalk": {
          if (age < 1.2) {
            target = POSES.crouch; // creep
            walkT = 0.45;
            speedF = 0.35;
          } else if (age < 2.0) {
            target = POSES.crouch;
            wiggle = Math.sin(age * 30) * 1.3; // the butt wiggle
          } else if (age < 2.5) {
            const pr = (age - 2.0) / 0.5;
            target = POSES.leap;
            poseK = 18;
            lift = Math.sin(Math.PI * pr) * 15;
            x += dir * (pounceDist / 0.5) * dt;
            if (pr > 0.85 && once("land") && targetWord >= 0) breakWord(targetWord);
          } else {
            go("sit", 2.6);
            groomThisSit = false;
          }
          break;
        }
        case "pet": {
          target = POSES.sit;
          faceT = 1;
          const petting = now - lastPet.current < 500 && now - hoverStart.current > 400;
          if (petting) {
            eyeT = 0.3;
            purr = true;
            knead = true;
          } else if (now > nextSlowBlink) {
            // the slow blink: "I trust you"
            eyeT = 0.06;
            if (now > nextSlowBlink + 900) nextSlowBlink = now + 2600 + Math.random() * 1800;
          }
          break;
        }
      }

      // natural quick blinks
      if (now > nextBlink) {
        blinkUntil = now + 130;
        nextBlink = now + 2800 + Math.random() * 3200;
      }
      if (now < blinkUntil && eyeT > 0.5) eyeT = 0.06;

      const k = 1 - Math.exp(-dt * poseK);
      (Object.keys(pose) as (keyof Pose)[]).forEach((key) => {
        pose[key] = lerp(pose[key], target[key], k);
      });
      walk = lerp(walk, walkT, 1 - Math.exp(-dt * 6));
      face = lerp(face, faceT, 1 - Math.exp(-dt * 8));
      eye = lerp(eye, eyeT, 1 - Math.exp(-dt * (eyeT < 0.1 && state === "pet" ? 5 : 18)));
      gait += (dt / GAIT_T) * speedF * walk;
      if (state === "walk" || state === "stalk") x += dir * SPEED * speedF * walk * dt;
      x = clamp(x, minX - 10, maxX + 10);
      dirVis = lerp(dirVis, dir, 1 - Math.exp(-dt * 10));

      setFrame({ x, ground, lift, dirVis, pose: { ...pose }, walk, gait, t: now / 1000, eye, face, purr, knead, tap, tapReach, groom, wiggle, sleeping });
    };

    const iv = setInterval(tick, 33); // timer-driven so it never stalls
    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
    };
  }, [parts]);

  const letterStyle = (wfx: WordFx | undefined, k: number): React.CSSProperties => {
    if (!wfx || wfx.phase === "normal") {
      return { transform: "none", opacity: 1, transition: "transform 0.6s cubic-bezier(0.3,1.5,0.4,1), opacity 0.3s" };
    }
    const r = rand(wfx.seed + k);
    if (wfx.phase === "tap") {
      return { transform: `translate(${(r - 0.3) * 2.5}px, ${-1 - r * 2}px) rotate(${(r - 0.5) * 10}deg)`, transition: "transform 0.09s ease-out" };
    }
    if (wfx.phase === "crack") {
      return { transform: `translate(${(r - 0.5) * 2}px, ${r * 1.5}px) rotate(${(r - 0.5) * 8}deg)`, transition: "transform 0.08s" };
    }
    if (wfx.phase === "fall") {
      return {
        transform: `translate(${(r - 0.5) * 26}px, ${70 + r * 60}px) rotate(${(rand(wfx.seed + k * 7) - 0.5) * 240}deg)`,
        opacity: 0,
        transition: `transform 1.1s cubic-bezier(0.55,0,0.9,0.45) ${k * 35}ms, opacity 1s ease-in ${150 + k * 35}ms`,
      };
    }
    return { animation: `letter-drop 0.55s cubic-bezier(0.3,1.5,0.4,1) ${k * 45}ms both` };
  };

  const f = frame;
  const facing = f ? (f.dirVis >= 0 ? 1 : -1) : 1;
  const hit = f ? { left: Math.min(f.x - 22 * facing, f.x + 72 * facing), top: f.ground - f.lift - 66 } : null;

  return (
    <div ref={boxRef} className="relative pt-16">
      {enabled && f && (
        <>
          <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width={box.w} height={box.ground + 4} aria-hidden>
            <defs>
              <linearGradient id="kc-fur" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2b2e40" />
                <stop offset="0.55" stopColor={FUR} />
                <stop offset="1" stopColor="#0a0a0f" />
              </linearGradient>
              <radialGradient id="kc-eye" cx="0.45" cy="0.4" r="0.65">
                <stop offset="0" stopColor="#FEF08A" />
                <stop offset="0.6" stopColor="#FACC15" />
                <stop offset="1" stopColor="#d4a40c" />
              </radialGradient>
            </defs>
            {/* soft contact shadow */}
            <ellipse cx={f.x + 15 * SCALE * f.dirVis} cy={f.ground + 1} rx={Math.max(10, 28 - f.lift * 0.6)} ry={2.6} fill="rgba(0,0,0,0.35)" style={{ filter: "blur(1.5px)" }} />
            <g transform={`translate(${f.x.toFixed(2)} ${(f.ground - f.lift).toFixed(2)}) scale(${(f.dirVis * SCALE).toFixed(3)} ${SCALE})`}>
              <CatRig f={f} />
            </g>
            {hearts.map((h) => {
              const hx = f.x + f.dirVis * SCALE * (f.pose.shX + f.pose.headX) + h.dx;
              const hy = f.ground - f.lift - SCALE * (f.pose.shY + f.pose.headY) - 20;
              return (
                <g key={h.id} transform={`translate(${hx.toFixed(1)} ${hy.toFixed(1)}) scale(${h.s})`}>
                  <path className="kc-heart" d="M0 3.2 C-6.5 -1.8 -4.5 -7.4 0 -4.2 C4.5 -7.4 6.5 -1.8 0 3.2 Z" fill="#FACC15" />
                </g>
              );
            })}
            {f.purr && (
              <path
                className="purr-wave"
                d={`M${f.x + 42 * f.dirVis} ${f.ground - 40} q3 -3 6 0 q3 3 6 0`}
                stroke="var(--muted)"
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
              />
            )}
            {f.sleeping && (
              <text className="zzz" x={f.x + 52 * f.dirVis} y={f.ground - 34} fontSize="11" fill="var(--muted)" fontFamily="var(--font-geist-mono), monospace">
                z
              </text>
            )}
          </svg>
          {hit && (
            <div
              className="absolute z-10 cursor-grab"
              style={{ left: hit.left, top: hit.top, width: 94, height: 68 }}
              onPointerEnter={() => {
                hover.current = true;
                hoverStart.current = performance.now();
              }}
              onPointerMove={() => {
                lastPet.current = performance.now();
              }}
              onPointerLeave={() => {
                hover.current = false;
              }}
              aria-hidden
            />
          )}
        </>
      )}

      <p className="sr-only">{parts.map((p) => p.text).join(" ")}</p>
      <p aria-hidden>
        {parts.map((p, i) => {
          const wfx = fx[i];
          return (
            <span key={`w${i}`}>
              <span
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className={`relative inline-block ${p.strong ? "text-foreground" : ""} ${wfx?.phase === "crack" ? "word-crack" : ""}`}
              >
                {wfx?.phase === "crack" && (
                  <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
                    <path
                      d={`M${20 + rand(wfx.seed) * 20} 0 L${35 + rand(wfx.seed + 1) * 10} 16 L${28 + rand(wfx.seed + 2) * 12} 24 L${48 + rand(wfx.seed + 3) * 10} 40`}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={`M${55 + rand(wfx.seed + 4) * 15} 0 L${62 + rand(wfx.seed + 5) * 10} 14 L${70 + rand(wfx.seed + 6) * 12} 22`}
                      stroke="currentColor"
                      strokeWidth="1.2"
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
                {Array.from(p.text).map((ch, k) => (
                  <span key={k} className="inline-block" style={letterStyle(wfx, k)}>
                    {ch}
                  </span>
                ))}
              </span>
              {i < parts.length - 1 ? " " : ""}
            </span>
          );
        })}
      </p>
    </div>
  );
}
