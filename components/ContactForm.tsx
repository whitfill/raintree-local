"use client";

import { useState, type FormEvent } from "react";

const field = "w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2.5 text-base text-white focus:outline-none focus:border-rain focus:ring-2 focus:ring-rain";
const label = "block text-sm text-white/80 mb-1.5";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [mailto, setMailto] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      const body = Object.entries(data).filter(([k, v]) => v && k !== "company_url").map(([k, v]) => `${k.replace("_", " ")}: ${v}`).join("\n");
      setMailto(`mailto:mark@raintreems.com?subject=${encodeURIComponent("Raintree inquiry")}&body=${encodeURIComponent(body)}`);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-2xl p-8 border border-white/20 bg-white/10 text-lg">
        Thanks, your message is on its way. I&apos;ll get back to you within one business day.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="bg-white/10 rounded-2xl p-5 sm:p-6 space-y-4 border border-white/15">
      <div className="grid sm:grid-cols-2 gap-3">
        <div><label htmlFor="name" className={label}>Your name</label><input id="name" name="name" autoComplete="name" required maxLength={100} className={field} /></div>
        <div><label htmlFor="business" className={label}>Business name</label><input id="business" name="business" autoComplete="organization" required maxLength={150} className={field} /></div>
      </div>
      <div>
        <label htmlFor="interest" className={label}>I&apos;m interested in</label>
        <select id="interest" name="interest" className={`${field} [&>option]:text-charcoal`}>
          <option>Free 20-minute checkup</option>
          <option>Website ($195 + $49/month)</option>
          <option>Get found ($295)</option>
          <option>Put AI to work ($295)</option>
          <option>Not sure</option>
        </select>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div><label htmlFor="email" className={label}>Email</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} /></div>
        <div><label htmlFor="phone" className={label}>Phone (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} /></div>
      </div>
      <div><label htmlFor="message" className={label}>What&apos;s bugging you? (optional)</label><textarea id="message" name="message" rows={3} maxLength={2000} className={field} /></div>
      {/* Spam trap: people never see this */}
      <input type="text" name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="w-full bg-rain text-forest-dark py-3.5 rounded-xl font-bold text-base hover:bg-rain-light disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-white">
          That didn&apos;t send. <a href={mailto} className="underline font-semibold">Email it to mark@raintreems.com</a> instead.
        </p>
      )}
    </form>
  );
}
