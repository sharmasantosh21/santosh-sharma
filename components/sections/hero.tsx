"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui";
import { RotatingText } from "@/components/ui/rotating-text";
import { HeroOrbit } from "@/components/sections/hero-orbit";
import { profile, stats } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* Background aurora glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora-orb absolute -left-20 top-10 h-72 w-72 rounded-full opacity-25 blur-3xl" />
        <div className="aurora-orb absolute right-0 top-1/3 h-80 w-80 rounded-full opacity-20 blur-3xl" />
      </div>

      <Container className="grid items-center gap-12 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-1.5 text-xs font-medium text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for new opportunities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl"
          >
            Hi, I&apos;m {profile.name.split(" ")[0]}
            <br />
            <RotatingText
              words={profile.roles}
              className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent"
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] transition hover:scale-[1.02]"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-accent transition hover:bg-accent-soft"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="flex items-center gap-3 pt-2"
          >
            <SocialButton
              href={profile.socials.linkedin}
              label="LinkedIn"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </SocialButton>
            <SocialButton href={profile.socials.github} label="GitHub">
              <GithubIcon className="h-[18px] w-[18px]" />
            </SocialButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroOrbit />
        </motion.div>
      </Container>

      {/* Stats bar */}
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 bg-surface px-6 py-6"
            >
              <span className="text-3xl font-bold text-brand sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.1em] text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface-2 text-fg transition hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  );
}
