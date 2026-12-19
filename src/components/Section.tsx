import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
        <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-accent to-cyan" />
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}
