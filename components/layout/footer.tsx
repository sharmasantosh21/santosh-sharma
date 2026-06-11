import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui";
import { navLinks, profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas-alt py-12">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a href="#top" className="text-lg font-bold tracking-tight">
              Santosh<span className="text-brand">.dev</span>
            </a>
            <p className="mt-1 text-sm text-muted">
              Bringing ideas to life with clean, performant code.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <FooterIcon href={profile.socials.linkedin} label="LinkedIn">
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </FooterIcon>
            <FooterIcon href={profile.socials.github} label="GitHub">
              <GithubIcon className="h-[18px] w-[18px]" />
            </FooterIcon>
            <FooterIcon href={`mailto:${profile.email}`} label="Email">
              <Mail className="h-[18px] w-[18px]" />
            </FooterIcon>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with Next.js + Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterIcon({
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
      className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg transition hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  );
}
