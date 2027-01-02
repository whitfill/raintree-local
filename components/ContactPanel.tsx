"use client";

import { useEffect, useState } from "react";
import ScoreForm, { type FormMode } from "./ScoreForm";
import SampleReport from "./SampleReport";

const HEAD: Record<FormMode, { title: string; sub: string }> = {
  score: { title: "Get your free Google Profile Score", sub: "Find out what customers see. It's free, and you'll have your score within one business day. Tell me your business name and where to send it, and I'll do the rest." },
  website: { title: "Ask about a website", sub: "Tell me a little about your business and what you need. I'll reply within one business day with what I'd do and the price." },
  ai: { title: "Ask about putting AI to work", sub: "Tell me the task that eats your week. I'll reply within one business day with whether it's a good fit and the price." },
};

function modeFromHash(hash: string): FormMode | null {
  if (hash === "#contact-website") return "website";
  if (hash === "#contact-ai") return "ai";
  if (hash === "#contact-score") return "score";
  return null;
}

export default function ContactPanel({ phoneE164, phoneDisplay }: { phoneE164: string; phoneDisplay: string }) {
  const [mode, setMode] = useState<FormMode>("score");

  useEffect(() => {
    const apply = () => {
      const m = modeFromHash(window.location.hash);
      if (!m) return;
      setMode(m);
      // the browser can't scroll to #contact-website (no such element), so do it here
      setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 50);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const h = HEAD[mode];
  return (
    <div className="grid md:grid-cols-2 gap-12 items-start">
      <div>
        <span className="text-brass-light text-xs font-bold uppercase tracking-[0.25em]">{mode === "score" ? "Free Google Profile Score" : "Ask a question"}</span>
        <h2 className="text-3xl font-bold mt-3 mb-4">{h.title}</h2>
        <p className="text-white/80 leading-relaxed mb-6">{h.sub}</p>
        <div className="space-y-3 text-sm text-white/70 mb-8">
          <p>📞 <a href={`tel:${phoneE164}`} className="hover:text-white">{phoneDisplay}</a> &nbsp;(call or text)</p>
          <p>📧 <a href="mailto:mark@raintreems.com" className="hover:text-white underline">mark@raintreems.com</a></p>
          <p>📍 Bryan, TX &nbsp;·&nbsp; Serving the Brazos Valley</p>
        </div>
        {mode === "score" && <SampleReport />}
      </div>
      <div>
        <ScoreForm idPrefix="main" mode={mode} key={mode} />
        {mode !== "score" && (
          <p className="text-sm text-white/70 mt-4">Want to start with the free Google score instead? <a href="#contact-score" className="underline">Switch to the score form</a>.</p>
        )}
      </div>
    </div>
  );
}
