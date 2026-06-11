"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <Section id="projects">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="A few things I've built — from streaming AI interfaces to real-time 3D and developer tooling."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i} className="h-full">
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.title} details`}
                className="card-surface group relative flex h-full flex-col gap-5 overflow-hidden rounded-[24px] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40"
              >
                <span
                  aria-hidden
                  className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
                  style={{ background: project.accent }}
                />

                <div className="flex items-start justify-between gap-3">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-2xl text-lg font-bold text-white"
                    style={{ background: project.accent }}
                  >
                    {project.title.charAt(0)}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-brand" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted">{project.subtitle}</p>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface-2 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
