import { Caveat } from "next/font/google";
import { AsciiTerrain } from "./AsciiTerrain";

const hand = Caveat({ subsets: ["latin"], weight: ["400", "500"] });

export function QuoteBand() {
  return (
    <section className="relative overflow-hidden pt-24" aria-label="A quote I work by">
      <figure className="mx-auto max-w-3xl px-6 text-center">
        <blockquote className={`${hand.className} text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.15] text-neutral-100`}>
          &ldquo;Risk comes from not knowing
          <br />
          what you&apos;re doing.&rdquo;
        </blockquote>
        <figcaption className={`${hand.className} mt-6 text-[clamp(1.5rem,3vw,2rem)] text-neutral-400`}>
          Warren Buffett
        </figcaption>
      </figure>
      <div className="-mt-4">
        <AsciiTerrain />
      </div>
    </section>
  );
}
