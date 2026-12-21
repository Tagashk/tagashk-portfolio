import { Mail } from "lucide-react";
import { footer, profile, sections } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const heading = "text-sm font-semibold uppercase tracking-wider text-foreground";
const iconLink =
  "flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";

export default function Footer() {
  const connect = [
    { label: "GitHub", href: profile.github, icon: <GitHubIcon />, external: true },
    ...(profile.linkedin
      ? [{ label: "LinkedIn", href: profile.linkedin, icon: <LinkedInIcon />, external: true }]
      : []),
    { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="size-5" aria-hidden="true" />, external: false },
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold text-foreground">{profile.name}</p>
          <p className="mt-1 font-medium text-cyan">{footer.title}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">{footer.tagline}</p>
        </div>

        <nav aria-label="Quick links">
          <p className={heading}>Quick links</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-muted">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="transition hover:text-foreground">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>Connect</p>
          <div className="mt-4 flex gap-3">
            {connect.map(({ label, href, icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={iconLink}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 pt-6 pb-24 text-center text-sm text-muted sm:pb-6">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
