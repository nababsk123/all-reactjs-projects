"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label mb-3">Selected Work</p>
              <h2 className="font-display max-w-xl text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
                Spaces that hold light and memory
              </h2>
            </div>
            <p className="max-w-sm font-body text-base leading-relaxed text-muted md:pb-1">
              A focused collection of residences and cultural spaces—each rooted
              in site, climate, and the rituals of daily life.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={0.08}
              className={project.span === "full" ? "md:col-span-2" : ""}
            >
              <article className="group">
                <a href={`#contact`} className="block">
                  <div
                    className={`project-image relative w-full overflow-hidden bg-stone-deep ${
                      project.span === "full"
                        ? "aspect-[16/9] md:aspect-[21/9]"
                        : "aspect-[4/5] md:aspect-[5/6]"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes={
                        project.span === "full"
                          ? "100vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20" />
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                          {project.title}
                        </h3>
                        <span className="font-display text-xs tracking-[0.16em] uppercase text-muted">
                          {project.year}
                        </span>
                      </div>
                      <p className="mt-2 max-w-lg font-body text-[0.95rem] leading-relaxed text-ink-soft">
                        {project.description}
                      </p>
                    </div>
                    <div className="shrink-0 font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted md:text-right">
                      <p>{project.typology}</p>
                      <p className="mt-1 text-brass">{project.location}</p>
                    </div>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
