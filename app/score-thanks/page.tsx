import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { PHONE_E164, PHONE_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thanks, your score is on its way | Raintree Marketing Services",
  robots: { index: false, follow: false },
};

export default function ScoreThanks() {
  return (
    <>
      <SiteNav />
      <main className="bg-forest-dark text-white min-h-screen pt-36 pb-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Got it. I&apos;m on it.</h1>
          <p className="text-lg text-white/80 mb-3">I&apos;ll check your profile by hand and email your score within one business day. Look for a message from mark@raintreems.com.</p>
          <p className="text-white/60 mb-10">If it isn&apos;t in your inbox by then, check your spam folder.</p>
          <a href={`tel:${PHONE_E164}`} className="inline-block bg-brass text-forest-dark px-8 py-4 rounded-md font-bold hover:bg-brass-light">
            Want to talk sooner? Call {PHONE_DISPLAY}
          </a>
          <p className="mt-8"><a href="/" className="text-brass-light underline">Back to the home page</a></p>
        </div>
      </main>
    </>
  );
}
