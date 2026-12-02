import { aboutMe } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-20 border-t border-black/10">
      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16">
        <div>
          <p className="section-num text-sm text-muted">01</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-1">About me</h2>
        </div>

        <div className="space-y-8 max-w-2xl">
          <p className="text-lg text-ink leading-relaxed">{aboutMe.intro}</p>

          <div>
            <h3 className="text-sm font-medium text-ink mb-2">Programming journey</h3>
            <p className="text-muted leading-relaxed">{aboutMe.journey}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-ink mb-2">Work I enjoy</h3>
            <p className="text-muted leading-relaxed">{aboutMe.enjoy}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-ink mb-2">Beyond code</h3>
            <p className="text-muted leading-relaxed">{aboutMe.hobbies}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
