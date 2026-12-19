import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center px-5 py-32 text-center">
      <div>
        <p className="font-mono text-cyan">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">Page not found</h1>
        <p className="mt-3 text-muted">The page you’re looking for doesn’t exist.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-gradient-to-r from-accent to-cyan px-5 py-2.5 font-semibold text-background hover:brightness-110">
          Back to home
        </Link>
      </div>
    </main>
  );
}
