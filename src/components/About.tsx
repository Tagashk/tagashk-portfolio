import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Turning ideas into working web apps">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-body">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid gap-4 rounded-2xl border border-line bg-surface p-6 shadow-xl shadow-black/20 backdrop-blur">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="border-b border-line pb-4 last:border-0 last:pb-0">
                <dt className="text-xs font-semibold uppercase tracking-wider text-cyan">{fact.label}</dt>
                <dd className="mt-1 font-medium text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
