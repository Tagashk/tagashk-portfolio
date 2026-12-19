import { Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import ContactForm from "./ContactForm";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Contact() {
  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: GitHubIcon, label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, external: true },
    ...(profile.linkedin
      ? [{ icon: LinkedInIcon, label: "LinkedIn", value: profile.linkedin.replace("https://www.", ""), href: profile.linkedin, external: true }]
      : []),
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s work together">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-body">
            I’m looking for a full-stack web developer role. If you have an opportunity, a project or a question, send me a message and I’ll get back to you.
          </p>
          <ul className="mt-8 space-y-4">
            {channels.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <span className="rounded-xl bg-gradient-to-br from-accent/20 to-cyan/20 p-2.5 text-cyan ring-1 ring-cyan/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
                    <span className="block break-all font-medium text-foreground">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-4 rounded-xl p-2 -m-2 transition hover:bg-surface-2"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
