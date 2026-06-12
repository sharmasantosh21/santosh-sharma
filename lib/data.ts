export const profile = {
  name: "Santosh Sharma",
  role: "Web Developer",
  roles: ["Web Developer", "AI Engineer"],
  monogram: "SS",
  tagline: "I build fast, accessible, performance-first web experiences.",
  summary:
    "Frontend Engineer with 4+ years delivering measurable impact on high-traffic web applications. Deep expertise in React, TypeScript, and performance-first architecture — actively building in Three.js, PWA/offline-first patterns, and AI-integrated UI.",
  location: "Pune, India",
  email: "sharmasursantosh@gmail.com",
  phone: "+91 7028364469",
  resumeUrl: "/Santosh_Sharma_4YOE_Frontend_Developer.pdf",
  socials: {
    linkedin: "https://linkedin.com/in/santosh-sharma21",
    github: "https://github.com/sharmasantosh21",
  },
} as const;

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "50%", label: "LCP Reduction" },
  { value: "$1.8k", label: "Monthly Cost Saved" },
  { value: "0", label: "A11y Violations (2+ yrs)" },
] as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const skillGroups = [
  {
    title: "Core",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "State & Data",
    items: ["Redux Toolkit", "RTK Query", "React Query", "Context API"],
  },
  {
    title: "Performance & Testing",
    items: [
      "Web Vitals (LCP/CLS/FID)",
      "Code Splitting",
      "Jest",
      "Cypress",
      "Playwright",
      "WCAG 2.1 AA",
    ],
  },
  {
    title: "Styling & UI",
    items: ["Tailwind CSS", "ShadCN/UI", "SCSS Modules", "Three.js", "Recharts"],
  },
  {
    title: "Tools & APIs",
    items: ["REST", "GraphQL", "WebSockets", "Git", "CI/CD", "Postman", "Agile/Scrum"],
  },
  {
    title: "Deployment",
    items: ["Docker", "Kubernetes", "AWS", "Vercel", "Netlify", "Render"],
  },
] as const;

export const experience = [
  {
    role: "Frontend Developer",
    company: "Amdocs",
    location: "Pune, India",
    period: "Feb 2022 – Present",
    points: [
      "Engineered an end-to-end performance overhaul of checkout and availability flows using React code splitting and aggressive CDN caching, cutting LCP from 4.2s to 2.1s (50% reduction) and bringing all Core Web Vitals into Google's “Good” threshold.",
      "Slashed third-party address-autocomplete API costs by $1,800/month (78% traffic reduction) by architecting a debounce-cache-cancel pipeline in React + RTK Query, recouping engineering investment within one sprint cycle.",
      "Owned accessibility compliance for 12+ customer-facing components, achieving zero critical violations for 2+ years and passing three consecutive third-party WCAG 2.1 AA audits.",
      "Architected a Service Availability Checker with deterministic address-matching, reducing incorrect pricing decisions by 45% and significantly cutting downstream support ticket volume.",
      "Designed a feature-flag–driven persona rendering system used across 3 squads, reducing UI inconsistency incidents by 30% and minimizing release-cycle coordination overhead.",
      "Established performance-first engineering standards, including virtualized list patterns and chunked rendering, reducing p95 render times on data-heavy views by 35%.",
    ],
  },
] as const;

export type Project = {
  /** URL-safe id used for the detail page route: /projects/<slug> */
  slug: string;
  title: string;
  subtitle: string;
  stack: string[];
  accent: string;
  /** Short bullet highlights shown on the card and detail page. */
  points: string[];
  // ---- Optional fields used on the detail page ----
  year?: string;
  role?: string;
  /** Longer overview shown at the top of the detail page. */
  description?: string;
  /** Extra deep-dive bullets shown only on the detail page. */
  features?: string[];
  /** External links. */
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-suggestion-ui",
    title: "AI Suggestion UI",
    subtitle: "Copilot-style Autocomplete",
    stack: ["React", "TypeScript", "RTK Query"],
    accent: "#6A57E0",
    year: "2025",
    role: "Frontend Engineer",
    description:
      "A production-pattern AI assistant panel that streams LLM responses token-by-token with confidence indicators, optimistic UI, and resilient AI-to-human handoff flows.",
    points: [
      "Built a production-pattern side-panel streaming LLM responses token-by-token with confidence indicators and optimistic UI, achieving <200ms perceived response latency.",
      "Implemented request-abort logic on stale prompts and structured fallback UI to ensure zero silent failures during AI-to-human handoff flows.",
    ],
    features: [
      "Token-by-token streaming with a typed RTK Query streaming endpoint.",
      "Optimistic UI with rollback on error and abortable in-flight requests.",
      "Confidence indicators and structured fallback states for graceful degradation.",
    ],
    github: "https://github.com/sharmasantosh21",
  },
  {
    slug: "3d-viewer-prototype",
    title: "3D Viewer Prototype",
    subtitle: "Browser-based GLTF Layout Viewer",
    stack: ["Three.js", "React", "TypeScript"],
    accent: "#96C6EA",
    year: "2025",
    role: "Frontend Engineer",
    description:
      "A browser-based 3D layout viewer that renders GLTF models at 60fps and keeps 2D annotation overlays perfectly synced with 3D geometry during navigation.",
    points: [
      "Engineered a browser-based 3D layout viewer rendering GLTF models with orbit controls, sustaining 60fps via frustum culling and Level of Detail (LOD) switching.",
      "Developed a scene-graph–driven overlay system using CSS3DRenderer to keep 2D annotation layers synchronized with 3D geometry during zoom/pan operations.",
    ],
    features: [
      "GLTF loading with orbit controls and responsive canvas resizing.",
      "Performance via frustum culling and Level of Detail (LOD) switching.",
      "CSS3DRenderer overlay layer synced to 3D transforms.",
    ],
    github: "https://github.com/sharmasantosh21",
  },
  {
    slug: "oracle-dml-to-select-generator",
    title: "Oracle DML-to-SELECT Generator",
    subtitle: "Regression Tooling",
    stack: ["Python", "SQL", "PL/SQL"],
    accent: "#4ADE80",
    year: "2025",
    role: "Developer",
    description:
      "A regression-testing tool that parses Oracle DML statements and auto-generates equivalent SELECT queries, removing manual, error-prone where-clause work.",
    points: [
      "Automated SELECT query generation using a custom AST-style parser, accelerating regression cycle turnaround by 65% and eliminating manual where-clause errors.",
    ],
    features: [
      "Custom AST-style parser for DML statements.",
      "Deterministic SELECT generation for repeatable regression runs.",
    ],
    github: "https://github.com/sharmasantosh21",
  },
];

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const education = {
  school: "Savitribai Phule Pune University",
  degree: "Bachelor of Engineering in Computer Science",
  detail: "CGPA: 7.84 · Pune, India",
  period: "2017 – 2021",
} as const;

export const currentlyBuilding = [
  "Three.js 3D scene rendering",
  "PWA architecture with service workers",
  "GraphQL query patterns & caching",
  "Zustand state management",
  "ShadCN/UI design system extensions",
] as const;
