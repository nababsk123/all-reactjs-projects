"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { studio } from "@/data/projects";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=2400&q=80"
            alt="Contemporary architectural interior with warm light and concrete planes"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-14 pt-32 md:px-10 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="section-label mb-5 text-brass-soft"
        >
          Architecture Studio · Est. {studio.founded}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-display max-w-[12ch] text-[clamp(3.4rem,12vw,9.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-paper"
        >
          {studio.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-md font-body text-lg font-light leading-relaxed text-paper/85 md:text-xl"
        >
          {studio.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <a href="#work" className="cta">
            View selected work
            <span aria-hidden>→</span>
          </a>
          <a href="#contact" className="cta-ghost text-paper border-paper/70 hover:text-brass-soft hover:border-brass-soft">
            Begin a project
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-paper/25"
      />
    </section>
  );
}
