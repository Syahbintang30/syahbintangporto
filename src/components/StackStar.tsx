"use client";

import { useEffect, useRef, useState } from "react";

const STAR =
  "M50 8 L61.8 35.8 L91.8 38.4 L69 58.2 L75.9 87.6 L50 72 L24.1 87.6 L31 58.2 L8.2 38.4 L38.2 35.8 Z";

/** Bintang, the little star. Eyes follow the cursor; it blinks now and then. */
export function StarFace({ size = 44, excited = false }: { size?: number; excited?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(2.4, d / 50);
      setLook({ x: (dx / d) * m, y: (dy / d) * m });
    };
    window.addEventListener("pointermove", onMove);
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 130);
        loop();
      }, 2600 + Math.random() * 2600);
    };
    loop();
    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(t);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 100 100" width={size} height={size} className="overflow-visible drop-shadow-[0_0_14px_rgba(250,204,21,0.45)]" aria-hidden>
      <path d={STAR} fill="#FACC15" stroke="#FACC15" strokeWidth="9" strokeLinejoin="round" />
      <path d="M30 40 Q34 33 41 32" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="34" cy="60" rx="5" ry="3" fill="#F97316" opacity="0.45" />
      <ellipse cx="66" cy="60" rx="5" ry="3" fill="#F97316" opacity="0.45" />
      <g style={{ transform: blink ? "scaleY(0.1)" : "scaleY(1)", transformOrigin: "50px 51px", transition: "transform 80ms" }}>
        <ellipse cx="41" cy="51" rx="5.2" ry="6.2" fill="#141416" />
        <ellipse cx="59" cy="51" rx="5.2" ry="6.2" fill="#141416" />
        <circle cx={42.4 + look.x} cy={49 + look.y} r="1.8" fill="#fff" />
        <circle cx={60.4 + look.x} cy={49 + look.y} r="1.8" fill="#fff" />
      </g>
      <path
        d={excited ? "M43 60 Q50 69 57 60" : "M45 61 Q50 65.5 55 61"}
        stroke="#141416"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
