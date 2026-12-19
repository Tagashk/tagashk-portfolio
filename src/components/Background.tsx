// Fixed decorative background: two soft blue/cyan glows and a faint grid.
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="glow glow-1 absolute -left-40 -top-40 size-[640px] rounded-full bg-accent/20 blur-[120px]" />
      <div className="glow glow-2 absolute -right-40 top-1/3 size-[560px] rounded-full bg-cyan/10 blur-[120px]" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.035) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}
