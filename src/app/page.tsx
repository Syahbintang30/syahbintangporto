import Image from "next/image";
import { profile } from "@/data/content";
import { OutsideCode } from "@/components/Beyond";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { KittyBio } from "@/components/KittyBio";
import { SiteFooter } from "@/components/SiteFooter";
import { Showcase } from "@/components/Showcase";
import { Stack } from "@/components/Stack";
import { Work } from "@/components/Work";
import { SectionHeader, icons, panel } from "@/components/ui";

// split a sentence into words for the walking cat; it plays with a few of them
const PLAYED = new Set(["Bintang,", "Wardell.", "software", "business"]);
const words = (text: string, strong: boolean) =>
  text.split(" ").map((w) => ({ text: w, strong, target: PLAYED.has(w) }));

function About() {
  const facts = [
    ["Education", profile.education],
    ["Based in", profile.location],
    ["Focus", "Full-stack web development"],
    ["Status", "Open to full-time roles"],
  ];
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
        <SectionHeader icon={icons.about} label="About" title="I start with the business, then write the code." />

        <div className="mt-14 grid gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:items-stretch lg:gap-16">
          {/* portrait fills the full height of the text column */}
          <figure className={`${panel} group relative min-h-[420px] overflow-hidden p-2`}>
            <div className="relative h-full min-h-[404px] overflow-hidden rounded-2xl">
              <Image
                src={profile.avatar}
                alt="Syah Bintang"
                fill
                sizes="340px"
                className="scale-[1.45] object-cover [object-position:50%_62%] [transform-origin:54%_58%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-sm text-white">
                <span className="font-medium">Bintang</span>
                <span className="text-white/60">aka Wardell</span>
              </figcaption>
            </div>
          </figure>

          {/* words, without another box around them */}
          <div className="flex flex-col justify-between gap-10 py-2">
            <div className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
              <KittyBio
                parts={[
                  ...words("Hi, I'm Bintang, though most people call me Wardell.", true),
                  ...words(`${profile.bio.split(". ")[0]}.`, false),
                ]}
              />
              <p>{profile.bio.split(". ").slice(1).join(". ")}</p>
            </div>
            <dl className="grid border-t border-white/10 sm:grid-cols-2">
              {facts.map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex items-baseline justify-between gap-4 border-b border-white/10 py-4 sm:block ${
                    i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6"
                  }`}
                >
                  <dt className="text-sm text-neutral-500">{k}</dt>
                  <dd className="text-right text-[15px] sm:mt-1 sm:text-left">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <OutsideCode />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Showcase />
        <Work />
        <Stack />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
