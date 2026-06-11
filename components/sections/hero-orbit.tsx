"use client";

import Image from "next/image";
import {
  SiGraphql,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";

const techTiles = [
  { label: "React", Icon: SiReact, color: "#61DAFB" },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { label: "GraphQL", Icon: SiGraphql, color: "#E10098" },
  { label: "Three.js", Icon: SiThreedotjs },
];

export function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* Glow */}
      <div className="aurora-orb absolute left-1/2 top-1/2 z-0 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl" />

      {/* Centered avatar (background) */}
      <div className="absolute inset-x-0 bottom-0 z-[1] mx-auto flex h-[88%] w-[68%] items-end justify-center">
        <Image
          src="/dev.png"
          alt="Santosh Sharma illustration"
          width={408}
          height={612}
          priority
          className="h-full w-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* Orbital rings (on top of avatar) */}
      <div className="pointer-events-none absolute inset-0 z-10 rounded-full border border-line-strong/60" />
      <div className="pointer-events-none absolute inset-[14%] z-10 rounded-full border border-line" />
      <div className="pointer-events-none absolute inset-[30%] z-10 rounded-full border border-line/70" />

      {/* Rotating ring of tech tiles (on top of avatar) */}
      <div className="animate-[spin_32s_linear_infinite] absolute inset-0 z-20">
        {techTiles.map(({ label, Icon, color }, i) => {
          const angle = (i / techTiles.length) * Math.PI * 2;
          const radius = 46; // % from center
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);
          return (
            <div
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div
                className="animate-[spin-reverse_32s_linear_infinite] flex flex-col items-center gap-1 rounded-2xl border border-line bg-surface px-3 py-2"
                aria-label={label}
              >
                <Icon
                  className="h-6 w-6 sm:h-7 sm:w-7"
                  style={color ? { color } : undefined}
                />
                <span className="text-[9px] font-semibold tracking-wide text-fg sm:text-[10px]">
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
