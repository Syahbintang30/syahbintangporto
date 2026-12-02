import { ventures } from "@/data/content";
import { Arrow, Chip, icons, panel } from "./ui";

function DendengCard() {
  const b = ventures.business;
  return (
    <article className={`${panel} flex flex-col overflow-hidden p-3 md:col-span-3`}>
      {/* site preview: embeds the live site once it exists, otherwise a coming soon frame */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.06]">
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
          <span className="size-2.5 rounded-full bg-neutral-700" />
          <span className="size-2.5 rounded-full bg-neutral-700" />
          <span className="size-2.5 rounded-full bg-neutral-700" />
          <span className="ml-3 flex-1 truncate rounded bg-white/5 px-2 py-0.5 text-center font-mono text-[11px] text-muted">
            {b.url ? b.url.replace(/^https?:\/\//, "") : "rakyatdendang"}
          </span>
        </div>
        <div className="relative aspect-[16/9]">
          {b.embedUrl ? (
            <iframe
              src={b.embedUrl}
              title={`${b.name} website`}
              loading="lazy"
              className="absolute inset-0 size-full border-0 bg-white"
            />
          ) : (
            <div className="theme-dark absolute inset-0 grid place-items-center overflow-hidden bg-white">
              {/* soft brand-green tints on white */}
              <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-green-100 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-10 size-64 rounded-full bg-emerald-50 blur-3xl" />
              <div className="relative text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-green-700/60">Indonesian dendeng</p>
                <p className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-green-800">
                  Rakyat<span className="text-green-600">Dendang</span>
                </p>
                <p className="mt-3 text-sm text-neutral-500">Spiced dried beef, made the Indonesian way</p>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs text-green-800">
                  <span className="size-1.5 animate-pulse rounded-full bg-green-500" />
                  Website coming soon
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-6 sm:p-5">
        <p className="text-sm text-neutral-500">My business · Food brand</p>
        <h3 className="mt-1 text-2xl font-semibold tracking-tight">{b.name}</h3>
        <p className="mt-3 leading-relaxed text-muted">
          RakyatDendang sells dendeng, Indonesian spiced dried beef. Running it keeps me close
          to the same questions my clients deal with every day: stock, pricing, orders, and keeping customers coming back.
        </p>
        {b.url && (
          <a
            href={b.url}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-black transition-opacity hover:opacity-85"
          >
            Visit {b.name} <Arrow />
          </a>
        )}
      </div>
    </article>
  );
}

// Decorative growth line from 2019 to today. Shape only, no real figures.
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const GROWTH = [10, 14, 12, 22, 19, 27, 25, 36, 33, 44, 41, 52, 49, 61, 58, 72];

function GrowthChart() {
  const W = 320;
  const H = 170;
  const padX = 8;
  const top = 18;
  const bottom = 26;
  const x = (i: number) => padX + (i / (GROWTH.length - 1)) * (W - padX * 2);
  const y = (v: number) => top + (1 - v / 80) * (H - top - bottom);

  // smooth path through the points
  const pts = GROWTH.map((v, i) => [x(i), y(v)] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  const area = `${d} L ${pts[pts.length - 1][0]} ${H - bottom} L ${pts[0][0]} ${H - bottom} Z`;
  const [ex, ey] = pts[pts.length - 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="size-full" aria-hidden>
      <defs>
        <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#34d399" stopOpacity="0.28" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1={padX} x2={W - padX} y1={top + t * (H - top - bottom)} y2={top + t * (H - top - bottom)} stroke="white" strokeOpacity="0.05" />
      ))}

      <path d={area} fill="url(#growth-fill)" />
      <path d={d} fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" className="growth-line" pathLength={1} />

      {/* dollar signs drifting up from the line */}
      {[3, 7, 11, 14].map((i, k) => (
        <text
          key={i}
          x={x(i)}
          y={y(GROWTH[i]) - 8}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#34d399"
          className="dollar-float"
          style={{ animationDelay: `${k * 0.9}s` }}
        >
          $
        </text>
      ))}

      {/* today */}
      <circle cx={ex} cy={ey} r="7" fill="#34d399" fillOpacity="0.18" className="animate-pulse" />
      <circle cx={ex} cy={ey} r="3.2" fill="#34d399" />

      {/* years */}
      {YEARS.map((yr, i) => (
        <text
          key={yr}
          x={padX + (i / (YEARS.length - 1)) * (W - padX * 2)}
          y={H - 8}
          textAnchor={i === 0 ? "start" : i === YEARS.length - 1 ? "end" : "middle"}
          fontSize="8"
          fill="#737373"
          fontFamily="var(--font-geist-mono), monospace"
        >
          {yr}
        </text>
      ))}
    </svg>
  );
}

function MarketsCard() {
  return (
    <article className={`${panel} flex flex-col overflow-hidden p-3 md:col-span-2`}>
      <div className="theme-dark overflow-hidden rounded-2xl border border-white/[0.06] bg-[radial-gradient(ellipse_at_top,#0f1a14_0%,#0a0a0a_75%)]">
        <div className="flex items-center justify-between px-4 pt-4">
          <span className="grid size-8 place-items-center rounded-full bg-emerald-400/10 text-sm font-semibold text-emerald-300">$</span>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-neutral-400">Since 2019</span>
        </div>
        <div className="aspect-[16/10] px-2 pb-2 md:aspect-auto md:h-[250px]">
          <GrowthChart />
        </div>
      </div>
      <div className="p-4 pt-6 sm:p-5">
        <p className="text-sm text-neutral-500">Personal account</p>
        <h3 className="mt-1 text-2xl font-semibold tracking-tight">Trader and investor</h3>
        <p className="mt-3 leading-relaxed text-muted">
          I have been trading and investing my own money since 2019. It trained me to make decisions from data, manage
          risk, and stay calm when the numbers move.
        </p>
      </div>
    </article>
  );
}

/** Lives inside the About section: two separate things I do outside of code. */
export function OutsideCode() {
  return (
    <div className="mt-20">
      <Chip icon={icons.spark}>Beyond code</Chip>
      <h3 className="mt-5 max-w-2xl text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
        I also run a small food business and invest.
      </h3>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        Two separate things outside of client work. RakyatDendang is my own dendeng brand. On my own account, I trade
        and invest. Neither is a fund or an investment firm.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-5">
        <DendengCard />
        <MarketsCard />
      </div>
    </div>
  );
}
