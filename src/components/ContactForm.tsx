"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

const field =
  "mt-2 w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-foreground placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

// The site is static (no server), so the form opens the visitor's email app with the message filled in.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-surface p-6 backdrop-blur sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-foreground">
          Name
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block text-sm font-medium text-foreground">
          Email
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-foreground">
        Message
        <textarea name="message" required rows={5} placeholder="Hi Tagash, I’d like to talk about…" className={`${field} resize-y`} />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-cyan px-6 py-3 font-semibold text-background shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:w-auto"
      >
        <Send className="size-4" aria-hidden="true" /> Send Message
      </button>
      <p className="mt-3 text-xs text-muted" aria-live="polite">
        {sent ? "Your email app should open with the message ready to send." : "Opens your email app with the message filled in."}
      </p>
    </form>
  );
}
