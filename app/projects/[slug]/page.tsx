import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { getProject, getProjectSlugs, profile } from "@/lib/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Pre-render a static page for every project at build time.
export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — ${profile.name}`,
    description: project.description ?? project.subtitle,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <header className="mt-8 flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <span
            className="grid h-14 w-14 place-items-center rounded-2xl text-2xl font-bold text-white"
            style={{ background: project.accent }}
          >
            {project.title.charAt(0)}
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="text-muted">{project.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
          {project.role ? <span>Role: {project.role}</span> : null}
          {project.year ? <span>Year: {project.year}</span> : null}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line bg-surface-2 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.github || project.demo) && (
          <div className="flex flex-wrap gap-3 pt-1">
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.06em]"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.06em] transition hover:border-brand hover:text-brand"
              >
                <GithubIcon className="h-4 w-4" />
                View Code
              </a>
            ) : null}
          </div>
        )}
      </header>

      {project.description ? (
        <p className="mt-10 text-lg leading-relaxed text-muted">
          {project.description}
        </p>
      ) : null}

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
          Highlights
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {project.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 leading-relaxed text-muted"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {point}
            </li>
          ))}
        </ul>
      </section>

      {project.features && project.features.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
            Key Features
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 leading-relaxed text-muted"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
