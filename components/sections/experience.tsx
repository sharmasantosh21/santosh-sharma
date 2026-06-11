"use client";

import { Briefcase } from "lucide-react";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience" className="bg-canvas-alt">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Where I've made impact"
            description="Measurable outcomes from building and scaling high-traffic web applications."
          />
        </Reveal>

        <div className="relative flex flex-col gap-8">
          <span
            aria-hidden
            className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-line sm:block"
          />
          {experience.map((job, i) => (
            <Reveal
              key={job.company}
              delay={i}
              className="relative flex flex-col gap-5 sm:pl-16"
            >
              <span className="absolute left-0 top-1 hidden h-10 w-10 place-items-center rounded-full border border-line bg-surface text-brand sm:grid">
                <Briefcase className="h-4 w-4" />
              </span>

              <div className="card-surface flex flex-col gap-5 rounded-[24px] p-8">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="text-brand">{job.company}</p>
                    <p className="text-sm text-muted">{job.location}</p>
                  </div>
                  <span className="rounded-full bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-brand">
                    {job.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-3">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted sm:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
