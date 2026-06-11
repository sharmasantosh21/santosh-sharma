"use client";

import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { currentlyBuilding, education, profile } from "@/lib/data";

export function About() {
  return (
    <Section id="about" className="bg-canvas-alt">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="The developer behind the code"
            description={profile.tagline}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card-surface flex flex-col gap-5 rounded-[24px] p-8">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m a Frontend Engineer who turns complex requirements into
              fast, accessible, and delightful interfaces. Over the past 4+
              years I&apos;ve specialised in performance-first React
              architecture — shaving seconds off load times, cutting
              infrastructure costs, and holding a zero-violation accessibility
              bar across multi-year audit cycles.
            </p>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Today I&apos;m pushing into Three.js, PWA/offline-first patterns,
              and AI-integrated UI — building toward modern, collaborative
              planning interfaces.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4 text-brand" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <GraduationCap className="h-4 w-4 text-brand" />
                {education.degree}
              </span>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal className="card-surface rounded-[24px] p-7">
              <div className="mb-3 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-accent" />
                <h3 className="text-lg font-semibold">Education</h3>
              </div>
              <p className="font-semibold">{education.school}</p>
              <p className="text-sm text-muted">{education.degree}</p>
              <p className="mt-1 text-sm text-muted">{education.detail}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-accent">
                {education.period}
              </p>
            </Reveal>

            <Reveal className="card-surface rounded-[24px] p-7" delay={1}>
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                <h3 className="text-lg font-semibold">Currently Building</h3>
              </div>
              <ul className="flex flex-col gap-2">
                {currentlyBuilding.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
