type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  download?: boolean;
  className?: string;
};

const styles = {
  primary:
    "bg-gradient-to-r from-accent to-cyan text-background shadow-lg shadow-accent/25 hover:shadow-cyan/30 hover:brightness-110",
  ghost: "border border-line bg-surface text-foreground backdrop-blur hover:border-accent/60 hover:bg-surface-2",
};

// Link styled as a button. Used for every call-to-action on the site.
export default function Button({ href, children, variant = "primary", external, download, className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
