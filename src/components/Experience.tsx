import { Award, Briefcase, GraduationCap, Laptop, type LucideIcon } from "lucide-react";
import { timeline, type TimelineItem } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

const kinds: Record<TimelineItem["type"], { icon: LucideIcon; label: string }> = {
  education: { icon: GraduationCap, label: "Education" },
  training: { icon: Laptop, label: "Training" },
  certification: { icon: Award, label: "Certification" },
  work: { icon: Briefcase, label: "Experience" },
};

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience & education" title="My journey so far">
      <ol className="relative ml-4 border-l border-line sm:ml-6">
        {timeline.map((entry, i) => {
          const { icon: Icon, label } = kinds[entry.type];
          return (
            <li key={entry.title} className="relative pb-12 pl-10 last:pb-0 sm:pl-12">
              <span className="absolute -left-5 top-0 flex size-10 items-center justify-center rounded-full border border-accent/40 bg-background text-cyan shadow-lg shadow-accent/20">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <Reveal delay={i * 0.08}>
                <div className="rounded-2xl border border-line bg-surface p-6 backdrop-blur transition hover:border-accent/40">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold uppercase tracking-wider text-cyan">{label}</span>
                    <span className="text-muted">·</span>
                    <span className="text-muted">{entry.period}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{entry.title}</h3>
                  <p className="font-medium text-accent-light">{entry.place}</p>
                  <p className="mt-3 leading-relaxed text-body">{entry.detail}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
