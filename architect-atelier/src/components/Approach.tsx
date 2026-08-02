"use client";

import { Reveal } from "./Reveal";

const principles = [
  {
    number: "01",
    title: "Site as author",
    text: "Every building begins with topography, climate, and the quiet history of a place. We listen before we draw.",
  },
  {
    number: "02",
    title: "Light as material",
    text: "Daylight is treated as structure—shaped, filtered, and invited to change the mood of a room across the day.",
  },
  {
    number: "03",
    title: "Ritual over spectacle",
    text: "We design for how people gather, rest, and move—not for photographs alone. Beauty that endures use.",
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      className="relative border-y border-line bg-moss-deep px-5 py-24 text-paper md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="mb-16 max-w-2xl md:mb-24">
            <p className="mb-3 font-display text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-brass-soft">
              Approach
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Architecture as a conversation with place
            </h2>
            <p className="mt-6 font-body text-lg font-light leading-relaxed text-paper/70 md:text-xl">
              We work slowly and intentionally—pairing structural clarity with
              sensory richness so buildings feel inevitable on their land.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {principles.map((item, i) => (
            <Reveal key={item.number} delay={0.1 * i}>
              <div className="border-t border-paper/15 pt-8">
                <span className="font-display text-xs tracking-[0.2em] text-brass-soft">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-4 font-body text-base leading-relaxed text-paper/65">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
