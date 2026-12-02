import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import { OpenSystemButton, ProjectVisual } from "@/components/ProjectVisual";
import { mockHost } from "@/components/mockups";
import { SiteFooter } from "@/components/SiteFooter";
import { Chip, icons, panel, tile } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} · Case study · Syah Bintang`,
    description: p.summary,
    openGraph: { title: `${p.title} · Case study`, description: p.summary, ...(p.image ? { images: [p.image] } : {}) },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <main className="pt-28">
      {/* header */}
      <section className="relative isolate overflow-hidden">
        <div className="spotlight pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[1000px] -translate-x-1/2" />
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-10 sm:px-6">
          <Link href="/#work" className="reveal inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground">
            ← All work
          </Link>
          <div className="reveal mt-10 [animation-delay:60ms]">
            <Chip icon={icons.book}>Case study · {p.type}</Chip>
          </div>
          <h1 className="reveal mt-4 bg-gradient-to-b from-white to-neutral-500 bg-clip-text pb-1 text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-transparent [animation-delay:120ms]">
            {p.title}
          </h1>
          <p className="reveal mt-6 max-w-2xl text-xl leading-relaxed text-muted [animation-delay:200ms]">{p.summary}</p>
          <div className="reveal mt-8 flex flex-wrap gap-3 [animation-delay:280ms]">
            {p.url ? (
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-black transition-opacity hover:opacity-85"
              >
                Visit {p.domain} <span aria-hidden>↗</span>
              </a>
            ) : (
              <OpenSystemButton
                project={p}
                className="flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-black transition-opacity hover:opacity-85"
              />
            )}
            <Link
              href="/#contact"
              className="flex h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-6 text-sm transition-colors hover:bg-white/5"
            >
              Talk to me about a similar system
            </Link>
          </div>
        </div>
      </section>

      {/* big screenshot */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`reveal ${panel} p-2 shadow-[0_40px_120px_-40px_rgba(255,255,255,0.08)] [animation-delay:340ms]`}>
          <div className="flex items-center gap-2 px-3 pb-2.5 pt-1.5">
            <span className="size-2.5 rounded-full bg-neutral-700" />
            <span className="size-2.5 rounded-full bg-neutral-700" />
            <span className="size-2.5 rounded-full bg-neutral-700" />
            <span className="ml-3 flex-1 truncate rounded bg-white/5 px-2 py-1 text-center font-mono text-xs text-muted">
              {p.domain ?? mockHost[p.slug] ?? p.type}
            </span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <ProjectVisual project={p} priority sizes="(min-width: 1152px) 1152px, 100vw" interactive={!p.image} />
          </div>
        </div>
      </section>

      {/* meta */}
      <section className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Client", p.client],
            ["Role", p.role],
            ["Type", p.type],
            ["Status", p.status],
          ].map(([k, v]) => (
            <div key={k} className={`${tile} p-5`}>
              <dt className="text-xs text-neutral-500">{k}</dt>
              <dd className="mt-1.5 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* overview */}
      <section className="mx-auto mt-24 grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-[220px_1fr]">
        <div><Chip icon={icons.about}>Overview</Chip></div>
        <p className="text-xl leading-relaxed text-muted sm:text-2xl sm:leading-relaxed">{p.overview}</p>
      </section>

      {/* features */}
      <section className="mx-auto mt-24 grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-[220px_1fr]">
        <div><Chip icon={icons.code}>What I built</Chip></div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {p.features.map((f, idx) => (
            <li key={f.title} className={`${tile} p-6`}>
              <p className="font-mono text-xs text-neutral-600">{String(idx + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-medium tracking-tight">{f.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* stack */}
      <section className="mx-auto mt-24 grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-[220px_1fr]">
        <div><Chip icon={icons.stack}>Stack</Chip></div>
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full bg-white/[0.06] px-4 py-1.5 text-sm text-neutral-300">
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* gallery */}
      {p.gallery.length > 0 && (
        <section className="mx-auto mt-24 max-w-5xl px-4 sm:px-6">
          <div><Chip icon={icons.layers}>Gallery</Chip></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {p.gallery.map((g) => (
              <figure key={g.src} className={`${panel} relative aspect-[4/3] overflow-hidden`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 500px, 100vw" className="object-cover" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* next project */}
      <section className="mx-auto mt-32 max-w-5xl px-4 sm:px-6">
        <Link href={`/projects/${next.slug}`} className={`group ${panel} flex items-end justify-between gap-6 p-8 transition-colors hover:bg-white/[0.05] sm:p-12`}>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">Next case study</p>
            <p className="mt-3 text-4xl font-semibold tracking-[-0.04em] transition-colors group-hover:text-white sm:text-6xl">
              {next.title}
            </p>
            <p className="mt-2 text-muted">{next.summary}</p>
          </div>
          <span className="text-4xl text-neutral-600 transition-all group-hover:translate-x-1 group-hover:text-foreground" aria-hidden>
            →
          </span>
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
