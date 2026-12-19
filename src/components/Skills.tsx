import { Atom, Braces, Database, FileCode2, GitBranch, KeyRound, Network, Palette, Route, Server, Sparkles, type LucideIcon } from "lucide-react";
import { alsoWorkingWith, skills } from "@/data/profile";
import { GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const icons: Record<(typeof skills)[number]["icon"], LucideIcon | typeof GitHubIcon> = {
  html: FileCode2,
  css: Palette,
  js: Braces,
  react: Atom,
  node: Server,
  express: Route,
  mysql: Database,
  git: GitBranch,
  github: GitHubIcon,
  api: Network,
  jwt: KeyRound,
  ai: Sparkles,
};

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I work with">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map((skill, i) => {
          const Icon = icons[skill.icon];
          return (
            <li key={skill.name}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <div className="group h-full rounded-2xl border border-line bg-surface p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface-2 hover:shadow-lg hover:shadow-accent/10">
                  <div className="inline-flex rounded-xl bg-gradient-to-br from-accent/20 to-cyan/20 p-2.5 text-cyan ring-1 ring-cyan/20 transition group-hover:scale-110">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{skill.name}</h3>
                  <p className="mt-1 text-sm text-muted">{skill.note}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Reveal className="mt-10 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-medium text-muted">Also working with:</span>
        {alsoWorkingWith.map((name) => (
          <span key={name} className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-body">
            {name}
          </span>
        ))}
      </Reveal>
    </Section>
  );
}
