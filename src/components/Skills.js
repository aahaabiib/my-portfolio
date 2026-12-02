import { skillCategories } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20 border-t border-black/10">
      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16">
        <div>
          <p className="section-num text-sm text-muted">04</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-1">Skills</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skillCategories.map((cat) => (
            <div key={cat.name}>
              <h3 className="text-sm font-medium text-ink mb-5">{cat.name}</h3>
              <ul className="space-y-4">
                {cat.skills.map((s) => (
                  <li key={s.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-muted">{s.name}</span>
                      <span className="text-ink/70 tabular-nums">{s.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent transition-all"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
