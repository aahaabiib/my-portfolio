import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-black/10">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            Facebook
          </a>
          <a href={site.emailLink} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
