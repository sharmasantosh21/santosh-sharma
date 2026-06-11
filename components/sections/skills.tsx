"use client";

import type { CSSProperties, ComponentType } from "react";
import {
  Accessibility,
  Boxes,
  Cloud,
  Code2,
  Database,
  Gauge,
  Palette,
  RadioTower,
  Repeat,
  Rocket,
  Scissors,
  TestTubeDiagonal,
  Webhook,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  SiCss,
  SiCypress,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiKubernetes,
  SiNetlify,
  SiNextdotjs,
  SiPostman,
  SiReact,
  SiReactquery,
  SiRedux,
  SiRender,
  SiSass,
  SiShadcnui,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { skillGroups } from "@/lib/data";

const categoryIcons: Record<string, LucideIcon> = {
  Core: Boxes,
  "State & Data": Database,
  "Performance & Testing": Gauge,
  "Styling & UI": Palette,
  "Tools & APIs": Wrench,
  Deployment: Rocket,
};

type IconComponent = ComponentType<{
  className?: string;
  style?: CSSProperties;
}>;

type SkillIcon = { icon: IconComponent; color?: string };

const skillIcons: Record<string, SkillIcon> = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  HTML5: { icon: SiHtml5, color: "#E34F26" },
  CSS3: { icon: SiCss, color: "#1572B6" },
  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  "RTK Query": { icon: SiRedux, color: "#764ABC" },
  "React Query": { icon: SiReactquery, color: "#FF4154" },
  "Context API": { icon: SiReact, color: "#61DAFB" },
  "Web Vitals (LCP/CLS/FID)": { icon: Gauge, color: "#4285F4" },
  "Code Splitting": { icon: Scissors },
  Jest: { icon: SiJest, color: "#C21325" },
  Cypress: { icon: SiCypress, color: "#58D09E" },
  Playwright: { icon: TestTubeDiagonal, color: "#2EAD33" },
  "WCAG 2.1 AA": { icon: Accessibility, color: "#0066CC" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "ShadCN/UI": { icon: SiShadcnui },
  "SCSS Modules": { icon: SiSass, color: "#CC6699" },
  "Three.js": { icon: SiThreedotjs },
  Recharts: { icon: Code2, color: "#8884D8" },
  REST: { icon: Webhook, color: "#005571" },
  GraphQL: { icon: SiGraphql, color: "#E10098" },
  WebSockets: { icon: RadioTower, color: "#10B981" },
  Git: { icon: SiGit, color: "#F05032" },
  "CI/CD": { icon: SiGithubactions, color: "#2088FF" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  "Agile/Scrum": { icon: Repeat, color: "#6A57E0" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  AWS: { icon: Cloud, color: "#FF9900" },
  Vercel: { icon: SiVercel },
  Netlify: { icon: SiNetlify, color: "#00C7B7" },
  Render: { icon: SiRender, color: "#6A57E0" },
};

export function Skills() {
  return (
    <Section id="skills">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="My technical toolkit"
            description="The technologies I use to craft clean code and creative, performance-first interfaces."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const CategoryIcon = categoryIcons[group.title] ?? Boxes;
            return (
              <Reveal
                key={group.title}
                delay={i}
                className="card-surface group flex flex-col gap-5 rounded-[24px] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand transition group-hover:scale-110">
                    <CategoryIcon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const entry = skillIcons[item] ?? { icon: Code2 };
                    const Icon = entry.icon;
                    return (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-muted transition hover:border-brand/40 hover:text-fg"
                      >
                        <Icon
                          className="h-3.5 w-3.5 shrink-0"
                          style={entry.color ? { color: entry.color } : undefined}
                        />
                        {item}
                      </span>
                    );
                  })}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
