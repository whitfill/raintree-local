import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { PHONE_E164, PHONE_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy | Raintree Marketing Services",
  description: "What information Raintree Marketing Services collects through this website, what it is used for, and how to ask for it to be deleted.",
  alternates: { canonical: "https://www.raintreems.com/privacy" },
};

export default function Privacy() {
  return (
    <>
      <SiteNav />
      <main className="pt-28 pb-20 bg-white">
        <div className="max-w-2xl mx-auto px-6 text-charcoal-light leading-relaxed space-y-5">
          <h1 className="text-4xl font-bold text-charcoal">Privacy</h1>
          <p className="text-sm">Last updated January 1, 2027</p>
          <p>Raintree Marketing Services is run by Mark Whitfill in Bryan, Texas. This page explains, in plain words, what this website collects and what I do with it.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">What I collect</h2>
          <p>Only what you type into the forms on this site: your business name, city, your name, your email, and optionally your phone number, what is bugging you most, and whether you would like a 20-minute call. If you call or email me, I also have whatever you tell me.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">What I use it for</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To prepare and send you your free Google Profile Score, or to answer your message.</li>
            <li>To follow up with you once about it, by email, call or text.</li>
            <li>To talk with you about work, if you ask me to.</li>
          </ul>
          <p>I don&apos;t sell your details, rent them or share them for advertising.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Who handles it</h2>
          <p>When you send a form, the message is delivered to my inbox by an email delivery service (Resend). The site itself is hosted on Vercel, which keeps standard server logs such as IP addresses and the pages requested. These companies handle data only to provide their services to me.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Calls and texts</h2>
          <p>If you give me a phone number, I may call or text you about your request. Message and data rates may apply. Reply STOP to any text to opt out. I don&apos;t share phone numbers with anyone for marketing.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Cookies and tracking</h2>
          <p>This site doesn&apos;t set cookies and doesn&apos;t run advertising trackers. I use Vercel Web Analytics to count visits, which pages are viewed, and how many people send a form. It doesn&apos;t use cookies and doesn&apos;t follow you around the web or across other sites. It is not used for advertising.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">How long I keep it</h2>
          <p>Messages stay in my email until I no longer need them. You can ask me to delete yours at any time.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Your choices</h2>
          <p>To see, correct or delete what I have about you, or to stop hearing from me, email <a href="mailto:mark@raintreems.com" className="text-forest underline">mark@raintreems.com</a> or call <a href={`tel:${PHONE_E164}`} className="text-forest underline">{PHONE_DISPLAY}</a>.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Children</h2>
          <p>This site is for business owners and isn&apos;t meant for children under 13.</p>

          <h2 className="text-2xl font-bold text-charcoal pt-4">Changes</h2>
          <p>If I change this page, the date at the top changes too.</p>
        </div>
      </main>
    </>
  );
}
