"use client";

import { Reveal } from "./Reveal";
import { studio } from "@/data/projects";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-line px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="section-label mb-3">Contact</p>
          <h2 className="font-display max-w-3xl text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
            Tell us about the place you want to make
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="font-body text-lg font-light leading-relaxed text-ink-soft">
              We take on a limited number of commissions each year. Share a few
              words about your site, timeline, and ambition—we respond within
              five business days.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <p className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                  Email
                </p>
                <a
                  href={`mailto:${studio.email}`}
                  className="mt-2 inline-block font-display text-xl font-semibold text-ink transition-colors hover:text-moss md:text-2xl"
                >
                  {studio.email}
                </a>
              </div>
              <div>
                <p className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                  Studio
                </p>
                <p className="mt-2 whitespace-pre-line font-body text-base leading-relaxed text-ink-soft">
                  {studio.address}
                </p>
              </div>
              <div>
                <p className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                  Phone
                </p>
                <a
                  href={`tel:${studio.phone.replace(/[^\d+]/g, "")}`}
                  className="mt-2 inline-block font-body text-base text-ink-soft transition-colors hover:text-moss"
                >
                  {studio.phone}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.14}>
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-2 w-full border-0 border-b border-line bg-transparent py-3 font-body text-base text-ink outline-none transition-colors focus:border-moss"
                  />
                </label>
                <label className="block">
                  <span className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-2 w-full border-0 border-b border-line bg-transparent py-3 font-body text-base text-ink outline-none transition-colors focus:border-moss"
                  />
                </label>
              </div>
              <label className="block">
                <span className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                  Project type
                </span>
                <select
                  name="type"
                  className="mt-2 w-full appearance-none border-0 border-b border-line bg-transparent py-3 font-body text-base text-ink outline-none transition-colors focus:border-moss"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="residence">Residence</option>
                  <option value="cultural">Cultural</option>
                  <option value="workspace">Workspace</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label className="block">
                <span className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-muted">
                  Message
                </span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="mt-2 w-full resize-none border-0 border-b border-line bg-transparent py-3 font-body text-base text-ink outline-none transition-colors focus:border-moss"
                />
              </label>
              <button type="submit" className="cta mt-4">
                Send inquiry
                <span aria-hidden>→</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
