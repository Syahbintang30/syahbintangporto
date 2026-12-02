"use client";

// The loader's cat, now a guide in the Work section. It changes pose for each
// project: points at public work, waves, shushes for NDA work, or holds a lock.

export type CatPose = "point" | "wave" | "shush" | "lock";

export function GuideCat({ pose, message, step }: { pose: CatPose; message: string; step: number }) {
  return (
    <div className="flex items-end gap-3">
      <svg
        key={step}
        viewBox="0 0 120 112"
        className="cat-hop h-[128px] w-[138px] shrink-0 overflow-visible text-foreground"
        aria-hidden
      >
        <g fill="var(--background)" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* tail */}
          <path className="cat-tail-sway" d="M80 104 Q108 100 104 76 Q101 64 108 56" fill="none" />
          {/* body */}
          <path d="M38 106 Q36 72 60 68 Q84 72 82 106 Z" />
          {/* feet */}
          <ellipse cx="50" cy="106" rx="7" ry="3.5" />
          <ellipse cx="70" cy="106" rx="7" ry="3.5" />
          {/* ears + head */}
          <path d="M41 38 L43 18 L56 30 Z" />
          <path d="M79 38 L77 18 L64 30 Z" />
          <circle cx="60" cy="48" r="22" />
          <path d="M45.5 30 L46.5 24 L50.5 28" fill="none" strokeWidth="1.6" />
          <path d="M74.5 30 L73.5 24 L69.5 28" fill="none" strokeWidth="1.6" />
        </g>

        {/* face */}
        <g fill="currentColor">
          <g className="cat-blink">
            <ellipse cx="52" cy="47" rx="2.6" ry="3.4" />
            <ellipse cx="68" cy="47" rx="2.6" ry="3.4" />
          </g>
          <path d="M58 54 L62 54 L60 56.5 Z" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M56 58.5 Q58 60.5 60 58.5 Q62 60.5 64 58.5" />
          <path d="M36 52 L46 54 M36 57 L46 56.5 M84 52 L74 54 M84 57 L74 56.5" strokeWidth="1.1" opacity="0.7" />
        </g>

        {/* left arm resting */}
        <path d="M47 80 Q44 92 49 101" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />

        {/* right arm: the pose */}
        <g fill="var(--background)" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {pose === "point" && (
            <g className="cat-point">
              <path d="M73 80 Q90 74 108 66" fill="none" />
              <circle cx="110" cy="65" r="3.6" />
            </g>
          )}
          {pose === "wave" && (
            <g className="cat-wave" style={{ transformOrigin: "73px 80px" }}>
              <path d="M73 80 Q84 64 88 50" fill="none" />
              <circle cx="88.5" cy="47.5" r="3.6" />
            </g>
          )}
          {pose === "shush" && (
            <g>
              <path d="M73 82 Q76 68 66 61" fill="none" />
              <circle cx="64.5" cy="60" r="3.4" />
            </g>
          )}
          {pose === "lock" && (
            <g>
              <path d="M73 82 Q86 84 92 90" fill="none" />
              {/* padlock */}
              <path d="M93 86 L93 82 A5 5 0 0 1 103 82 L103 86" fill="none" strokeWidth="2" />
              <rect x="90" y="86" width="16" height="12" rx="3" />
              <circle cx="98" cy="92" r="1.4" fill="currentColor" stroke="none" />
            </g>
          )}
        </g>
      </svg>

      <p
        key={`m${step}`}
        className="bubble-pop relative mb-20 max-w-[210px] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[13px] leading-snug text-neutral-300"
      >
        {message}
      </p>
    </div>
  );
}
