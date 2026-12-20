import Image from "next/image";
import { Bot, CheckCircle2, ExternalLink, LayoutDashboard, MessagesSquare, ShieldCheck, Code2 } from "lucide-react";
import { projects, type Project } from "@/data/profile";
import { GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

function Badges({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {stack.map((tech) => (
        <li key={tech} className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent-light">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.github && !project.demo) {
    return <p className="text-sm text-muted">Code and live demo coming soon</p>;
  }
  return (
    <div className="flex flex-wrap gap-3">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accent/60 hover:bg-surface-2"
        >
          <GitHubIcon className="size-4" /> GitHub
        </a>
      )}
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-cyan px-4 py-2 text-sm font-semibold text-background transition hover:brightness-110"
        >
          <ExternalLink className="size-4" aria-hidden="true" /> Live Demo
        </a>
      ) : (
        <span className="inline-flex items-center px-1 py-2 text-sm text-muted">Live demo coming soon</span>
      )}
    </div>
  );
}

// Designed preview for the featured forum project (used until a real screenshot is added).
function ForumPreview() {
  const tiles = [
    { icon: Bot, label: "Gemini AI chatbot" },
    { icon: MessagesSquare, label: "Questions & answers" },
    { icon: LayoutDashboard, label: "Admin dashboard" },
    { icon: ShieldCheck, label: "Moderation & reports" },
  ];
  return (
    <div className="relative flex h-full min-h-72 flex-col overflow-hidden rounded-xl border border-line bg-[#0f172a]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-amber-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
      </div>
      <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/25 blur-3xl" />
      <div className="relative grid flex-1 grid-cols-2 gap-3 p-5">
        {tiles.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col justify-between rounded-lg border border-line bg-surface p-4">
            <Icon className="size-7 text-cyan" aria-hidden="true" />
            <p className="mt-6 text-sm font-medium text-foreground">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Preview({ project, fill = false }: { project: Project; fill?: boolean }) {
  if (project.image) {
    return (
      <div className={`aspect-video overflow-hidden rounded-xl border border-line ${fill ? "lg:aspect-auto lg:h-full" : ""}`}>
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1280}
          height={720}
          className="size-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
      </div>
    );
  }
  return (
    <div className="flex aspect-video items-center justify-center rounded-xl border border-line bg-gradient-to-br from-accent/15 to-cyan/10">
      <Code2 className="size-10 text-cyan" aria-hidden="true" />
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" eyebrow="Projects" title="Featured work">
      {featured && (
        <Reveal>
          <article className="group relative overflow-hidden rounded-3xl border border-accent/30 bg-surface p-6 shadow-2xl shadow-accent/10 backdrop-blur sm:p-8">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
            <div className="grid gap-8 lg:grid-cols-2">
              {featured.image ? <Preview project={featured} fill /> : <ForumPreview />}
              <div className="flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Main project</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">{featured.title}</h3>
                <p className="mt-4 leading-relaxed text-body">{featured.description}</p>
                {featured.highlights && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {featured.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-body">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6">
                  <Badges stack={featured.stack} />
                </div>
                <div className="mt-6">
                  <Links project={featured} />
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {others.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.08} className="h-full">
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10">
              <Preview project={project} />
              <h3 className="mt-5 text-xl font-semibold text-foreground">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{project.description}</p>
              <div className="mt-4">
                <Badges stack={project.stack} />
              </div>
              <div className="mt-5">
                <Links project={project} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
