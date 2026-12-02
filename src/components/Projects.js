import Link from "next/link";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-6 py-20 border-t border-black/10">
      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16 mb-14">
        <div>
          <p className="section-num text-sm text-muted">03</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-1">Projects</h2>
        </div>
        <div>
          <p className="text-muted max-w-md">
            Selected work in card format. Open any project for full details, stack, challenges and links.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <article
            key={p.id}
            className="group rounded-xl border border-black/10 bg-white/40 overflow-hidden hover:shadow-md transition"
          >
            <div
              className={`aspect-[16/10] bg-gradient-to-br ${p.previewBg} flex items-center justify-center flex-col gap-2 p-6 text-center`}
            >
              <span className="text-3xl">{p.emoji}</span>
              <span className={`font-medium ${p.dark ? "text-white" : "text-ink"}`}>
                {p.previewTitle}
              </span>
              <span className={`text-xs max-w-[12rem] ${p.dark ? "text-zinc-400" : "text-muted"}`}>
                {p.previewSub}
              </span>
            </div>

            <div className="p-5">
              <p className="text-xs tracking-widest uppercase text-muted mb-2">{p.tag}</p>
              <h3 className="font-serif text-2xl text-ink mb-2">{p.name}</h3>
              <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-5">{p.blurb}</p>
              <Link
                href={`/projects/${p.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                View Details <span>↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
