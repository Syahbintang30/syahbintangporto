// Shared design primitives — glassy rounded panels + pill section headers.

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const icons = {
  work: <><rect {...P} x="3.5" y="7" width="17" height="12.5" rx="2" /><path {...P} d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" /></>,
  stack: <path {...P} d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4" />,
  cert: <><circle {...P} cx="12" cy="9" r="5" /><path {...P} d="M9 13.5L8 20l4-2 4 2-1-6.5" /></>,
  about: <><circle {...P} cx="12" cy="8.5" r="3.5" /><path {...P} d="M5 20a7 7 0 0 1 14 0" /></>,
  mail: <><rect {...P} x="3.5" y="5.5" width="17" height="13" rx="2" /><path {...P} d="M4 7l8 6 8-6" /></>,
  spark: <path {...P} d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />,
  book: <><path {...P} d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" /><path {...P} d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" /></>,
  layers: <><rect {...P} x="4" y="4" width="16" height="16" rx="3" /><path {...P} d="M4 10h16M10 10v10" /></>,
  code: <path {...P} d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
};

export function Chip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] pl-2 pr-4 text-sm text-neutral-300 backdrop-blur">
      <span className="grid size-6 place-items-center rounded-full bg-white/[0.08]">
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
          {icon}
        </svg>
      </span>
      {children}
    </span>
  );
}

export function SectionHeader({
  icon,
  label,
  title,
  sub,
  center,
}: {
  icon: React.ReactNode;
  label: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <Chip icon={icon}>{label}</Chip>
      <h2 className={`mt-5 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] ${center ? "mx-auto max-w-3xl" : "max-w-2xl"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-lg leading-relaxed text-muted ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>{sub}</p>}
    </div>
  );
}

/** Glassy rounded surface used for every card on the site. */
export const panel = "rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm";
export const tile = "rounded-2xl border border-white/[0.06] bg-white/[0.035]";

export function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- per-project icon + generated cover (for work without screenshots) ---------- */

const projectIconPaths: Record<string, React.ReactNode> = {
  "manufacturing-erp": <><rect {...P} x="3.5" y="4" width="7" height="7" rx="1.5" /><rect {...P} x="13.5" y="4" width="7" height="7" rx="1.5" /><rect {...P} x="3.5" y="13" width="7" height="7" rx="1.5" /><path {...P} d="M17 13v7M13.5 16.5h7" /></>,
  "hris-payroll": <><circle {...P} cx="9" cy="8" r="3" /><path {...P} d="M3.5 19a5.5 5.5 0 0 1 11 0" /><path {...P} d="M16 7h4.5M16 11h4.5M17.5 15h3" /></>,
  "solana-program": <path {...P} d="M6 6.5h13l-2 2.5H4zM6 11h13l-2 2.5H4M7 15.5h13L18 18H5z" />,
  "rust-indexer": <><ellipse {...P} cx="12" cy="6" rx="7" ry="2.5" /><path {...P} d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" /></>,
  "pos-inventory": <><rect {...P} x="4" y="3.5" width="16" height="11" rx="2" /><path {...P} d="M8 18.5h8M12 14.5v4M7.5 7.5h4M7.5 10.5h9" /></>,
  guitarclassbynde: <><path {...P} d="M9 18V6l10-2v12" /><circle {...P} cx="6.5" cy="18" r="2.5" /><circle {...P} cx="16.5" cy="16" r="2.5" /></>,
  nutrafood: <><path {...P} d="M5 21V10l5 3V10l5 3V6l4 2v13z" /><path {...P} d="M9 17h2M14 17h2" /></>,
  eshbi: <><path {...P} d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path {...P} d="M9 12l2 2 4-4" /></>,
};

export function ProjectIcon({ slug, size = 20 }: { slug: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {projectIconPaths[slug] ?? icons.code}
    </svg>
  );
}

/** Generated cover used when a project has no public screenshot (NDA work). */
export function ProjectCover({
  slug,
  title,
  type,
  confidential,
}: {
  slug: string;
  title: string;
  type: string;
  confidential?: boolean;
}) {
  return (
    <div className="theme-dark absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,#1a1d24_0%,#0a0a0a_70%)]">
      <div className="grid-bg absolute inset-0 opacity-60" />
      {/* faux app UI */}
      <div className="absolute inset-x-[8%] bottom-0 top-[38%] rounded-t-xl border border-b-0 border-white/10 bg-black/40 p-3 backdrop-blur-sm">
        <div className="flex gap-1.5">
          <span className="h-1.5 w-10 rounded-full bg-white/15" />
          <span className="h-1.5 w-6 rounded-full bg-white/10" />
          <span className="h-1.5 w-8 rounded-full bg-white/10" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
              <span className="block h-1 w-6 rounded-full bg-white/15" />
              <span className="mt-2 block h-2 w-10 rounded-full bg-white/25" />
            </div>
          ))}
        </div>
        <div className="mt-2 space-y-1.5">
          {[90, 75, 82, 60].map((w, i) => (
            <span key={i} className="block h-1.5 rounded-full bg-white/[0.07]" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      {/* title block */}
      <div className="absolute left-[8%] top-[10%] flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-neutral-200">
          <ProjectIcon slug={slug} size={22} />
        </span>
        <span>
          <span className="block text-lg font-semibold tracking-tight text-foreground">{title}</span>
          <span className="block text-xs text-neutral-500">{type}</span>
        </span>
      </div>
      {confidential && (
        <span className="absolute right-[6%] top-[11%] rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          NDA
        </span>
      )}
    </div>
  );
}
