"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { profile } from "@/lib/data";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Portfolio enquiry");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <Section id="contact">
      <Container>
        <div className="relative overflow-hidden rounded-[24px] border border-line bg-surface p-8 sm:p-12">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="aurora-orb absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-20 blur-3xl" />
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="Contact"
                title="Get in touch"
                description="Have a role, project, or idea in mind? I'd love to hear about it."
              />
              <div className="flex flex-col gap-3">
                <ContactRow icon={<Mail className="h-4 w-4" />} href={`mailto:${profile.email}`}>
                  {profile.email}
                </ContactRow>
                <ContactRow icon={<Phone className="h-4 w-4" />} href={`tel:${profile.phone}`}>
                  {profile.phone}
                </ContactRow>
                <ContactRow icon={<MapPin className="h-4 w-4" />}>
                  {profile.location}
                </ContactRow>
              </div>
              <div className="flex items-center gap-3">
                <Social href={profile.socials.linkedin} label="LinkedIn">
                  <LinkedinIcon className="h-[18px] w-[18px]" />
                </Social>
                <Social href={profile.socials.github} label="GitHub">
                  <GithubIcon className="h-[18px] w-[18px]" />
                </Social>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    placeholder="Your name"
                    value={form.name}
                    onChange={update("name")}
                    required
                  />
                  <Field
                    type="email"
                    placeholder="Your email"
                    value={form.email}
                    onChange={update("email")}
                    required
                  />
                </div>
                <Field
                  placeholder="Subject"
                  value={form.subject}
                  onChange={update("subject")}
                />
                <textarea
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={update("message")}
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-fg outline-none transition placeholder:text-muted focus:border-brand"
                />
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] transition hover:scale-[1.01]"
                >
                  Send it now
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-fg outline-none transition placeholder:text-muted focus:border-brand"
    />
  );
}

function ContactRow({
  icon,
  href,
  children,
}: {
  icon: React.ReactNode;
  href?: string;
  children: React.ReactNode;
}) {
  const content = (
    <span className="inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-fg">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-brand">
        {icon}
      </span>
      {children}
    </span>
  );
  return href ? <a href={href}>{content}</a> : content;
}

function Social({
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
