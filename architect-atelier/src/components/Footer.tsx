import { studio } from "@/data/projects";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink px-5 py-12 text-paper md:px-10 md:py-16">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p
            className="font-display text-3xl font-extrabold tracking-[0.06em] uppercase md:text-4xl"
          >
            {studio.name}
          </p>
          <p className="mt-3 max-w-sm font-body text-sm font-light leading-relaxed text-paper/55">
            Architecture shaped by light, land, and human ritual.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 font-display text-[0.68rem] tracking-[0.18em] uppercase text-paper/55">
          <a href="#work" className="transition-colors hover:text-paper">
            Work
          </a>
          <a href="#approach" className="transition-colors hover:text-paper">
            Approach
          </a>
          <a href="#studio" className="transition-colors hover:text-paper">
            Studio
          </a>
          <a href="#contact" className="transition-colors hover:text-paper">
            Contact
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-2 border-t border-paper/10 pt-8 font-display text-[0.65rem] tracking-[0.14em] uppercase text-paper/40 md:flex-row md:justify-between">
        <p>© {year} {studio.name} Architecture Studio</p>
        <p>{studio.based}</p>
      </div>
    </footer>
  );
}
