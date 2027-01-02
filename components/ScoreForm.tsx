"use client";

import { useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";

const field = "w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2.5 text-base text-white placeholder:text-white/50 focus:outline-none focus:border-rain focus:ring-2 focus:ring-rain/40";
const label = "block text-sm text-white/80 mb-1.5";
const hint = "block text-xs text-white/60 mt-1";

// Free Google Profile Score request. Posts to /api/contact, then goes to /score-thanks.
// `compact` is the short version shown in the hero; the full one sits at #contact.
export type FormMode = "score" | "website" | "ai";

const MODE_TEXT: Record<FormMode, { button: string; message: string }> = {
  score: { button: "Send my free score", message: "Anything else I should know? (optional)" },
  website: { button: "Send my question", message: "Tell me about your business and what you need (optional)" },
  ai: { button: "Send my question", message: "What task eats your week? (optional)" },
};

export default function ScoreForm({ compact = false, idPrefix = "score", mode = "score" }: { compact?: boolean; idPrefix?: string; mode?: FormMode }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [problem, setProblem] = useState("");
  const [mailto, setMailto] = useState("");
  const id = (n: string) => `${idPrefix}-${n}`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!raw.business?.trim() || !raw.city?.trim() || !raw.name?.trim() || !raw.email?.trim()) {
      setProblem("I need a business name, city, your name and an email so I can reply.");
      setStatus("idle");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.email.trim())) {
      setProblem("That email doesn't look right. Please check it, for example name@gmail.com.");
      setStatus("idle");
      return;
    }
    setProblem("");
    setStatus("sending");
    const data = { ...raw, kind: mode, checkup: raw.checkup ? "yes" : "" };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      track("score_request", { form: idPrefix, kind: mode });
      window.location.href = "/score-thanks";
    } catch {
      const body = Object.entries(data).filter(([k, v]) => v && k !== "company_url").map(([k, v]) => `${k}: ${v}`).join("\n");
      setMailto(`mailto:mark@raintreems.com?subject=${encodeURIComponent("Free Google Profile Score request")}&body=${encodeURIComponent(body)}`);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} noValidate className="bg-white/10 rounded-2xl p-5 sm:p-6 space-y-4 border border-white/15 text-white">
      {compact && <p className="text-lg font-bold">Get your free Google Profile Score</p>}
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={id("business")} className={label}>Business name</label>
          <input id={id("business")} name="business" autoComplete="organization" required maxLength={150} className={field} />
          {!compact && <span className={hint}>As it appears on Google, if you know</span>}
        </div>
        <div>
          <label htmlFor={id("city")} className={label}>City</label>
          <input id={id("city")} name="city" required maxLength={80} placeholder="Bryan, Brenham…" className={field} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={id("name")} className={label}>Your name</label>
          <input id={id("name")} name="name" autoComplete="name" required maxLength={100} className={field} />
        </div>
        <div>
          <label htmlFor={id("email")} className={label}>Email</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
          {!compact && <span className={hint}>{mode === "score" ? "Where I'll send your score" : "Where I'll reply"}</span>}
        </div>
      </div>
      {!compact && (
        <>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor={id("phone")} className={label}>Phone (optional)</label>
              <input id={id("phone")} name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} />
              <span className={hint}>Only if you&apos;d rather I call or text</span>
            </div>
            {mode === "score" && (
            <div>
                <label htmlFor={id("interest")} className={label}>What&apos;s bugging you most? (optional)</label>
                <select id={id("interest")} name="interest" defaultValue="" className={`${field} [&>option]:text-charcoal`}>
                  <option value="">Choose one</option>
                  <option>Not showing up on Google</option>
                  <option>Not enough reviews</option>
                  <option>Old or no website</option>
                  <option>Too much busywork</option>
                  <option>Not sure</option>
                </select>
              </div>
            )}
          </div>
          <div>
            <label htmlFor={id("message")} className={label}>{MODE_TEXT[mode].message}</label>
            <textarea id={id("message")} name="message" rows={3} maxLength={2000} className={field} />
          </div>
          <label className="flex items-start gap-2 text-sm text-white/80">
            <input type="checkbox" name="checkup" className="mt-1" />
            <span>I&apos;d also like the free 20-minute call to go over it.</span>
          </label>
          <p className="text-xs text-white/60">If you add a phone number, you agree I may call or text you about your request. Message and data rates may apply. Reply STOP to opt out of texts.</p>
        </>
      )}
      {/* Spam trap: people never see this */}
      <input type="text" name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="w-full bg-rain text-forest-dark py-3.5 rounded-xl font-bold text-base hover:bg-rain-light disabled:opacity-60">
        {status === "sending" ? "Sending…" : MODE_TEXT[mode].button}
      </button>
      <p className="text-xs text-white/70">
        No obligation. I use your details to reply to you and follow up once. I don&apos;t sell them. <a href="/privacy" className="underline">Privacy</a>
      </p>
      {!compact && mode === "score" && <p className="text-xs text-white/70">Scores are for Brazos Valley and nearby businesses. No Google profile yet? I&apos;ll tell you how to get one set up.</p>}
      {problem && <p role="alert" className="text-sm text-white font-semibold">{problem}</p>}
      {status === "error" && (
        <p role="alert" className="text-sm text-white">
          That didn&apos;t go through. Please call me at <a href="tel:+19799775900" className="underline font-semibold">(979) 977-5900</a>, or <a href={mailto} className="underline font-semibold">email it to mark@raintreems.com</a>.
        </p>
      )}
    </form>
  );
}
