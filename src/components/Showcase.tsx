import { FloatingCards } from "./FloatingCards";
import { Chip, icons } from "./ui";

// Band between hero and Work: floating project cards around a short statement.
export function Showcase() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative mx-auto flex h-[300px] max-w-6xl items-center justify-center px-4 text-center lg:h-[560px]">
        <FloatingCards />
        <div className="relative z-10">
          <Chip icon={icons.spark}>Shipped</Chip>
          <p className="mt-5 bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-transparent">
            Software that
            <br />
            businesses run on.
          </p>
        </div>
      </div>
    </section>
  );
}
