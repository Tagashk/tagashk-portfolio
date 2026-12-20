"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

const field =
  "mt-2 w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-foreground placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

// The site is static (no server), so messages are delivered by Web3Forms, which emails them to profile.email.
// The access key is public by design: it can only send messages to that one inbox.
const WEB3FORMS_ACCESS_KEY = "b12f0043-8cbf-4a4a-b98b-1050c110815b";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: "tagashk.de portfolio",
          name,
          email: String(data.get("email")).trim(),
          message: String(data.get("message")).trim(),
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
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
      {/* Hidden from people; spam bots that fill it in get rejected by Web3Forms. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-cyan px-6 py-3 font-semibold text-background shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:w-auto"
      >
        <Send className="size-4" aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <p
        className={`mt-3 text-sm ${status === "sent" ? "text-emerald-400" : status === "error" ? "text-red-400" : "text-muted"}`}
        aria-live="polite"
      >
        {status === "sent" && "Thanks! Your message was sent. I’ll reply by email soon."}
        {status === "error" && (
          <>
            Sorry, the message could not be sent. Please email me at{" "}
            <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
