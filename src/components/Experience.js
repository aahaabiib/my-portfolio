import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-20 border-t border-black/10">
      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16">
        <div>
          <p className="section-num text-sm text-muted">02</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-1">Experience</h2>
        </div>

        <div>
          <p className="text-muted mb-12 max-w-md">
            Commercial work and continuous learning. A foundation in frontend development.
          </p>

          {experience.map((job) => (
            <div key={job.company} className="mb-14 last:mb-0">
              <div className="flex items-start gap-3">
                <span className="mt-2 w-2 h-2 rounded-sm bg-accent shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-medium text-ink">{job.company}</h3>
                    <span className="text-sm text-muted">{job.period}</span>
                  </div>
                  <p className="text-muted mt-1">{job.role}</p>
                  <ul className="mt-5 space-y-2.5 text-muted text-[15px] leading-relaxed">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-accent/60">•</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
