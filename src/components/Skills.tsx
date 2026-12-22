import { Database, GitBranch, Monitor, Server, Sparkles, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

const icons: Record<(typeof skillGroups)[number]["icon"], LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  ai: Sparkles,
  tools: GitBranch,
};

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I work with">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <li key={group.title} className={i === 0 ? "lg:col-span-2" : undefined}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div className="group h-full rounded-2xl border border-line bg-surface p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface-2 hover:shadow-lg hover:shadow-accent/10">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex rounded-xl bg-gradient-to-br from-accent/20 to-cyan/20 p-2.5 text-cyan ring-1 ring-cyan/20 transition group-hover:scale-110">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted">{group.note}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                    {group.skills.map((skill) => (
                      <li key={skill} className="rounded-full border border-line bg-background/50 px-3 py-1 text-sm text-body">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
