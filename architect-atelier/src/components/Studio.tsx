"use client";

import Image from "next/image";
import { Reveal } from "./Reveal";
import { studio } from "@/data/projects";

export function Studio() {
  return (
    <section id="studio" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-stone-deep md:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
              alt="Quiet studio workspace with models and natural light"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={0.12}>
          <p className="section-label mb-3">The Studio</p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Led by {studio.principal}
          </h2>
          <p className="mt-6 font-body text-lg font-light leading-relaxed text-ink-soft">
            Meridian is a boutique architecture practice founded in{" "}
            {studio.founded}. We design residences, cultural spaces, and quiet
            workplaces across continents—always with a small team, always with
            the same obsession: buildings that feel inevitable once they exist.
          </p>
          <p className="mt-5 font-body text-lg font-light leading-relaxed text-ink-soft">
            From our studios in Los Angeles and Copenhagen, we collaborate with
            craftspeople, landscape designers, and clients who value permanence
            over trend.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-line pt-8">
            <div>
              <dt className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                Founded
              </dt>
              <dd className="mt-2 font-display text-2xl font-semibold text-ink">
                {studio.founded}
              </dd>
            </div>
            <div>
              <dt className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                Based
              </dt>
              <dd className="mt-2 font-display text-2xl font-semibold text-ink">
                LA · CPH
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
