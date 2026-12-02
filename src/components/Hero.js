import Image from "next/image";
import { site, highlights } from "@/data/content";

export default function Hero() {
  return (
    <section id="home" className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-start">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-muted mb-6">
            {site.title}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.15] text-ink max-w-xl">
            I build frontend products that stay{" "}
            <span className="italic text-accent">clear</span> as they grow.
          </h1>
          <p className="mt-8 text-muted leading-relaxed max-w-lg">{site.about}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-accentSoft transition"
            >
              View Work <span>↗</span>
            </a>
            <a
              href={site.resumeUrl}
              className="inline-flex items-center gap-2 border border-black/15 text-ink px-5 py-2.5 rounded-md text-sm font-medium hover:bg-black/5 transition"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-5 text-sm text-muted">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              GitHub ↗
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              LinkedIn ↗
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              Facebook ↗
            </a>
            <a href={site.emailLink} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              Email ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div className="relative w-48 h-56 md:w-56 md:h-64 rounded-lg overflow-hidden bg-black/5 border border-black/5">
            <Image
              src={site.avatar}
              alt={site.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 192px, 224px"
              priority
            />
          </div>
          <p className="mt-4 text-sm font-medium text-ink">{site.name}</p>
          <p className="text-xs text-muted">{site.designation}</p>
          <p className="text-xs text-muted mt-0.5">{site.location}</p>
        </div>
      </div>

      <div className="mt-16 pt-10 border-t border-black/10 grid sm:grid-cols-3 gap-8 text-sm">
        {highlights.map((h) => (
          <div key={h.label}>
            <p className="text-xs tracking-widest uppercase text-muted mb-2">{h.label}</p>
            <p className="text-ink">{h.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
