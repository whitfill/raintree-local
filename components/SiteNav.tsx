"use client";

import { useState } from "react";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#faq", label: "Questions" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main" className="fixed top-0 w-full bg-warm-white/95 backdrop-blur-sm z-50 border-b border-forest/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="/" className="leading-tight">
          <span className="font-bold text-forest-dark text-lg tracking-tight">Raintree</span>
          <span className="block sm:inline sm:ml-2 text-charcoal-light text-xs sm:text-sm">Marketing Services</span>
        </a>
        <div className="hidden md:flex items-center gap-1 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="px-3 py-2 rounded-lg text-charcoal-mid hover:text-forest hover:bg-forest/5 font-medium">{l.label}</a>
          ))}
          <a href="tel:+19799775900" className="ml-2 px-3 py-2 font-semibold text-forest-dark whitespace-nowrap">(979) 977-5900</a>
          <a href="/#contact" className="bg-forest text-white px-4 py-2 rounded-lg font-semibold hover:bg-forest-dark whitespace-nowrap">Get my free score</a>
        </div>
        <div className="flex md:hidden items-center gap-2 text-sm">
          <a href="tel:+19799775900" className="border border-forest/25 text-forest-dark px-3 py-2.5 rounded-lg font-semibold">Call</a>
          <a href="/#contact" className="bg-forest text-white px-3 py-2.5 rounded-lg font-semibold">Free score</a>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="border border-forest/25 text-forest-dark px-3 py-2.5 rounded-lg font-semibold">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-forest/10 bg-warm-white px-4 py-2">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 font-medium text-charcoal">{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
