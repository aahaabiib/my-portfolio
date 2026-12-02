import { site } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20 border-t border-black/10">
      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16">
        <div>
          <p className="section-num text-sm text-muted">06</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-1">Contact</h2>
        </div>

        <div>
          <h3 className="font-serif text-3xl md:text-4xl text-ink mb-4">
            Let&apos;s talk frontend.
          </h3>
          <p className="text-muted max-w-md mb-10">
            Open to junior frontend roles, internships and freelance work. Reach out by email,
            phone, or WhatsApp.
          </p>

          <div className="space-y-5 text-[15px]">
            <div>
              <p className="text-xs tracking-widest uppercase text-muted mb-1">Email</p>
              <a
                href={site.emailLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {site.email} ↗
              </a>
            </div>

            <div>
              <p className="text-xs tracking-widest uppercase text-muted mb-1">Phone</p>
              <a href={`tel:${site.phone}`} className="text-ink hover:text-accent transition">
                {site.phone}
              </a>
            </div>

            <div>
              <p className="text-xs tracking-widest uppercase text-muted mb-1">WhatsApp</p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {site.phone} ↗
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              GitHub ↗
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              LinkedIn ↗
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition">
              Facebook ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
