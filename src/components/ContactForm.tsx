"use client";

import { useState } from "react";
import { ChevronDown, Send } from "lucide-react";
import { profile } from "@/data/profile";

const field =
  "mt-2 w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-foreground placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

// The site is static (no server), so messages are delivered by Web3Forms, which emails them to profile.email.
// The access key is public by design: it can only send messages to that one inbox.
const WEB3FORMS_ACCESS_KEY = "b12f0043-8cbf-4a4a-b98b-1050c110815b";

type Status = "idle" | "sending" | "sent" | "error";

// Shown in the Subject dropdown; the choice is put at the start of the email subject.
const subjects = ["Job opportunity", "Freelance project", "Question", "Other"];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [topicChosen, setTopicChosen] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const topic = String(data.get("topic"));
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[${topic}] Portfolio message from ${name}`,
          from_name: "tagashk.de portfolio",
          name,
          topic,
          email: String(data.get("email")).trim(),
          message: String(data.get("message")).trim(),
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setTopicChosen(false);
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
        Subject
        <span className="relative block">
          <select
            name="topic"
            required
            defaultValue=""
            onChange={() => setTopicChosen(true)}
            className={`${field} cursor-pointer appearance-none pr-10 ${topicChosen ? "" : "text-muted/70"}`}
          >
            <option value="" disabled>
              Select a subject
            </option>
            {subjects.map((subject) => (
              <option key={subject} value={subject} className="bg-background text-foreground">
                {subject}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 mt-1 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        </span>
      </label>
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
