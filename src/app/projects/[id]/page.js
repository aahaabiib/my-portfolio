import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectById } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Ahsan Habib`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink transition mb-10"
        >
          ← Back to projects
        </Link>

        <p className="text-xs tracking-widest uppercase text-muted mb-3">{project.tag}</p>
        <h1 className="font-serif text-4xl md:text-5xl text-ink mb-4">{project.name}</h1>
        <p className="text-muted mb-2">My role / {project.role}</p>

        <div
          className={`mt-10 mb-12 rounded-xl overflow-hidden border border-black/10 aspect-[16/9] bg-gradient-to-br ${project.previewBg} flex items-center justify-center flex-col gap-3 p-8 text-center`}
        >
          <span className="text-5xl">{project.emoji}</span>
          <span className={`font-medium text-xl ${project.dark ? "text-white" : "text-ink"}`}>
            {project.previewTitle}
          </span>
          <span className={`text-sm max-w-sm ${project.dark ? "text-zinc-400" : "text-muted"}`}>
            {project.previewSub}
          </span>
        </div>

        <section className="mb-10">
          <h2 className="text-sm font-medium text-ink mb-3">Description</h2>
          <p className="text-muted leading-relaxed">{project.summary}</p>
          <p className="text-muted leading-relaxed mt-4">{project.contribution}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-sm font-medium text-ink mb-3">Main technology stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-sm border border-black/10 text-ink bg-white/50"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-sm font-medium text-ink mb-3">Challenges faced</h2>
          <p className="text-muted leading-relaxed">{project.challenges}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-medium text-ink mb-3">Potential improvements & future plans</h2>
          <p className="text-muted leading-relaxed">{project.improvements}</p>
        </section>

        <div className="flex flex-wrap gap-4 pt-6 border-t border-black/10">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-accentSoft transition"
          >
            Live project ↗
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-black/15 text-ink px-5 py-2.5 rounded-md text-sm font-medium hover:bg-black/5 transition"
          >
            GitHub (client) ↗
          </a>
          {project.githubServer && (
            <a
              href={project.githubServer}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-black/15 text-ink px-5 py-2.5 rounded-md text-sm font-medium hover:bg-black/5 transition"
            >
              GitHub (server) ↗
            </a>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
