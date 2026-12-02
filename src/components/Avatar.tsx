"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Line-art avatar of Syah: messy wavy dark hair, round face, big toothy smile
 * with smiling eyes, thin mustache + chin beard, open-collar white shirt.
 * Eyes follow the cursor, it blinks, and the head tilts toward the pointer.
 */
export function Avatar() {
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height * 0.4)) / window.innerHeight;
      setLook({ x: Math.max(-1, Math.min(1, dx * 2.2)), y: Math.max(-1, Math.min(1, dy * 2.2)) });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 130);
        loop();
      }, 2400 + Math.random() * 3000);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  const S = "#0a0a0a"; // ink
  const F = "#f7f7f5"; // paper
  const H = "#1c1c1c"; // hair

  return (
    <svg
      ref={ref}
      viewBox="0 0 300 340"
      role="img"
      aria-label="Illustration of Syah Bintang"
      className="avatar-breathe h-auto w-[260px] drop-shadow-[0_20px_60px_rgba(255,255,255,0.08)] sm:w-[320px]"
    >
      <defs>
        <filter id="outline" x="-10%" y="-10%" width="120%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="3.5" result="d" />
          <feFlood floodColor="#f7f7f5" />
          <feComposite in2="d" operator="in" result="o" />
          <feMerge>
            <feMergeNode in="o" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#outline)">
      {/* shoulders + white shirt */}
      <path d="M24 340 C28 268 78 242 118 234 L182 234 C222 242 272 268 276 340 Z" fill={F} stroke={S} strokeWidth="6" strokeLinejoin="round" />
      <path d="M150 282 L150 340" stroke={S} strokeWidth="4" />
      <circle cx="150" cy="306" r="3" fill={S} />
      <path d="M84 268 C94 292 98 314 98 340 M216 268 C206 292 202 314 202 340" stroke={S} strokeWidth="4" fill="none" />
      {/* shirt pocket */}
      <path d="M170 296 L198 296 L198 320 Q184 326 170 320 Z" fill="none" stroke={S} strokeWidth="3.5" strokeLinejoin="round" />

      {/* neck + open-collar V */}
      <path d="M126 198 L126 238 L150 282 L174 238 L174 198 Z" fill={F} stroke={S} strokeWidth="6" strokeLinejoin="round" />

      {/* open collar */}
      <path d="M118 232 L150 282 L128 290 L102 244 Z" fill={F} stroke={S} strokeWidth="5" strokeLinejoin="round" />
      <path d="M182 232 L150 282 L172 290 L198 244 Z" fill={F} stroke={S} strokeWidth="5" strokeLinejoin="round" />

      {/* head — tilts toward cursor */}
      <g
        style={{
          transform: `rotate(${look.x * 5}deg) translate(${look.x * 3}px, ${look.y * 2}px)`,
          transformOrigin: "150px 210px",
          transition: "transform 400ms cubic-bezier(.2,.7,.2,1)",
        }}
      >
        {/* ears */}
        <ellipse cx="84" cy="148" rx="14" ry="20" fill={F} stroke={S} strokeWidth="6" />
        <ellipse cx="216" cy="148" rx="14" ry="20" fill={F} stroke={S} strokeWidth="6" />
        <path d="M80 152 Q86 143 90 154" stroke={S} strokeWidth="3" fill="none" />
        <path d="M220 152 Q214 143 210 154" stroke={S} strokeWidth="3" fill="none" />

        {/* round, full face */}
        <path
          d="M84 132 C84 92 112 70 150 70 C188 70 216 92 216 132 C216 160 210 186 194 202 C180 216 166 222 150 222 C134 222 120 216 106 202 C90 186 84 160 84 132 Z"
          fill={F}
          stroke={S}
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* messy, wavy, voluminous hair */}
        <path
          d="M80 136 C70 100 80 70 104 58 C110 44 130 36 148 42 C162 32 186 36 196 50 C220 56 234 86 222 132
             C218 116 210 106 198 104 C200 94 192 86 182 88 C176 78 162 78 156 88
             C148 80 134 82 130 92 C120 88 108 96 108 106 C96 108 86 120 80 136 Z"
          fill={H}
          stroke={S}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* hair texture + strands falling on forehead */}
        <path d="M112 64 q12 -8 22 0 M160 48 q14 -4 22 6 M196 66 q10 4 12 16 M96 86 q4 -10 14 -14" stroke="#3d3d3d" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M144 88 q-2 12 -12 18" stroke={H} strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M166 90 q4 8 2 16" stroke={H} strokeWidth="5" fill="none" strokeLinecap="round" />

        {/* thick brows, slightly raised (happy) */}
        <path d="M108 120 Q123 110 140 117" stroke={S} strokeWidth="6.5" fill="none" strokeLinecap="round" />
        <path d="M160 117 Q177 110 192 120" stroke={S} strokeWidth="6.5" fill="none" strokeLinecap="round" />

        {/* smiling, slightly squinted eyes */}
        <g
          style={{
            transform: blink ? "scaleY(0.08)" : "scaleY(1)",
            transformOrigin: "150px 138px",
            transition: "transform 70ms",
          }}
        >
          <ellipse cx={125 + look.x * 3} cy={138 + look.y * 2} rx="7" ry="5.8" fill={S} />
          <ellipse cx={175 + look.x * 3} cy={138 + look.y * 2} rx="7" ry="5.8" fill={S} />
          <circle cx={127 + look.x * 3} cy={136.5 + look.y * 2} r="1.7" fill="#fff" />
          <circle cx={177 + look.x * 3} cy={136.5 + look.y * 2} r="1.7" fill="#fff" />
        </g>
        {/* smile crinkles at outer eye corners */}
        <path d="M110 134 l-7 -3 M110 140 l-7 2 M190 134 l7 -3 M190 140 l7 2" stroke={S} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

        {/* nose */}
        <path d="M150 142 Q143 158 150 162 Q155 164 158 160" stroke={S} strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* thin mustache */}
        <path d="M128 172 Q139 164 150 168 Q161 164 172 172 Q161 169 150 171 Q139 169 128 172 Z" fill={H} stroke={S} strokeWidth="1.5" strokeLinejoin="round" />

        {/* big toothy grin */}
        <path d="M121 177 Q150 183 179 177 Q173 199 150 201 Q127 199 121 177 Z" fill={H} stroke={S} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M125 179 Q150 185 175 179 L173 188 Q150 193 127 188 Z" fill="#fff" />
        <path d="M140 197 Q150 192 160 197 Q150 200 140 197 Z" fill="#6b6b6b" />

        {/* smile lines */}
        <path d="M110 166 q-6 10 0 20" stroke={S} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M190 166 q6 10 0 20" stroke={S} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />

        {/* chin beard + stubble */}
        <path d="M140 211 Q150 216 160 211 Q156 220 150 221 Q144 220 140 211 Z" fill={H} />
        {[
          [122, 204], [128, 210], [134, 214], [166, 214], [172, 210], [178, 204], [146, 216], [154, 216],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill={S} opacity="0.5" />
        ))}
      </g>
      </g>
    </svg>
  );
}
