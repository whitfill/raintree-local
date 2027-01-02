import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Terms | Raintree Marketing Services",
  description: "The terms for using raintreems.com and for Raintree Marketing Services' free Google Profile Score and paid services.",
  alternates: { canonical: "https://www.raintreems.com/terms" },
};

export default function Terms() {
  return (
    <>
      <SiteNav />
      <main className="pt-28 pb-20 bg-white">
        <div className="max-w-2xl mx-auto px-6 text-charcoal-light leading-relaxed space-y-5">
          <h1 className="text-4xl font-bold text-charcoal">Terms</h1>
          <p className="text-sm">Last updated January 1, 2027</p>
          <p>These are the terms for using raintreems.com and for working with Raintree Marketing Services, run by Mark Whitfill in Bryan, Texas. By using this site or asking for my services, you agree to them.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">The free Google Profile Score</h2>
          <p>The score is my own checklist, done by hand, to give you a starting point. It is my opinion. It is not a Google rating, and I am not affiliated with Google. It is free and comes with no obligation.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">No promised results</h2>
          <p>I can make your information complete, accurate and easy to understand. Nobody can promise a particular ranking, number of calls or amount of new business, and Google does not sell better local rankings. I don&apos;t make those promises.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Paid work and prices</h2>
          <p>The prices on this site are what I charge for the services described on it. For anything bigger, I give you a fixed price in writing before any work starts. A website includes hosting and maintenance for a monthly fee, billed month to month. You own your domain and your content.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Calls and texts</h2>
          <p>If you give me your phone number, I may call or text you about your request. Message and data rates may apply. Reply STOP to opt out of texts.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Your information</h2>
          <p>How I handle what you send me is described on the <a href="/privacy" className="text-forest underline">privacy page</a>.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Using this site</h2>
          <p>The information here is general and is not legal, tax or financial advice. Please don&apos;t misuse the forms or try to disrupt the site. Other businesses and products named here belong to their owners.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Limits</h2>
          <p>To the extent the law allows, I am not liable for indirect or consequential losses from using this site. Texas law applies to these terms.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Questions</h2>
          <p>Email <a href="mailto:mark@raintreems.com" className="text-forest underline">mark@raintreems.com</a>.</p>
        </div>
      </main>
    </>
  );
}
