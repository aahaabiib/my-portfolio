import { education } from "@/data/content";

export default function Education() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-6 py-20 border-t border-black/10">
      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16">
        <div>
          <p className="section-num text-sm text-muted">05</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-1">Education</h2>
        </div>

        <div className="space-y-10">
          {education.map((e) => (
            <div key={e.name} className="flex items-start gap-3">
              <span className="mt-2 w-2 h-2 rounded-sm bg-accent shrink-0" />
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-medium text-ink">{e.name}</h3>
                  <span className="text-sm text-muted">{e.period}</span>
                </div>
                <p className="text-muted mt-1">{e.degree}</p>
                <p className="text-muted text-[15px] mt-3 leading-relaxed max-w-xl">{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
