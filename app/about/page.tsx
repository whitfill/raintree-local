import Image from "next/image";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { WORK } from "@/lib/work";
import { BRYAN_PHOTOS } from "@/lib/bryan-photos";
import { businessLd, personLd, PERSON_ID, SITE_URL, PHONE_E164, PHONE_DISPLAY } from "@/lib/site";

const URL = `${SITE_URL}/about`;
export const metadata: Metadata = {
  title: "About Mark Whitfill | Raintree Marketing Services, Bryan TX",
  description:
    "Mark Whitfill runs Raintree Marketing Services from Bryan, Texas. A decade running Round Top Wifi, plus the sites and software he has built for the antique show world and local businesses.",
  alternates: { canonical: URL },
  openGraph: { title: "About Mark Whitfill | Raintree Marketing Services", url: URL, type: "profile", siteName: "Raintree Marketing Services" },
};

export default function AboutPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessLd(),
      personLd,
      {
        "@type": "AboutPage",
        "@id": `${URL}#page`,
        url: URL,
        name: "About Mark Whitfill",
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Raintree Marketing Services", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About", item: URL },
        ],
      },
    ],
  };
  const photo = BRYAN_PHOTOS[0];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />

      <main>

      <section className="bg-forest-dark text-white pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-brass-light text-xs font-bold uppercase tracking-[0.25em]">About</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-3 leading-tight">Mark Whitfill, Raintree Marketing Services</h1>
          <p className="text-lg text-white/75 mt-5 leading-relaxed">Websites, search and AI help for local businesses, from Bryan, Texas.</p>
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-3xl mx-auto px-6 text-charcoal-light text-lg leading-relaxed space-y-5">
          <p>I live in Bryan. Websites, search and AI confuse a lot of business owners, and clearing that up is what I enjoy. Raintree Marketing Services does that work at a price a local business can say yes to: a <a href="/services/websites" className="text-forest hover:underline">website</a> for $195 to start, and <a href="/services/seo-aeo" className="text-forest hover:underline">getting found</a> or <a href="/services/ai-help" className="text-forest hover:underline">putting AI to work</a> for $295, starting with a free Google Profile Score.</p>
          <p>Before this, I spent a decade running Round Top Wifi, the wireless internet infrastructure for the Round Top show grounds. That means I know that community from the inside: the vendors, the venues, the show rhythm, and what these businesses actually need. I am not a marketing agency that found Round Top in a Google search.</p>
          <p>Here is some of what I have built. You can visit every one of them.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-8">Sites and software I have built</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {WORK.map((w) => (
              <li key={w.name} className="bg-off-white rounded-xl border border-forest/10 overflow-hidden">
                <Image src={`/work/${w.img}.jpg`} alt={`Home page of ${w.name}`} width={960} height={600} sizes="(min-width: 768px) 480px, 100vw" className="w-full h-auto" />
                <div className="p-5">
                  <h3 className="font-bold text-charcoal"><a href={w.url} className="hover:text-forest hover:underline">{w.name}</a></h3>
                  <p className="text-charcoal-light text-sm mt-1 leading-relaxed">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-3xl mx-auto px-6">
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 768px) 768px, 100vw" className="w-full h-auto rounded-xl border border-forest/10" />
          <p className="text-xs text-charcoal-light mt-2">{photo.caption}. Photo by Mark Whitfill.</p>
          <div className="mt-10 bg-forest/5 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-charcoal mb-2">Let&apos;s talk about your business</h2>
            <p className="text-charcoal-light mb-5">Get a free Google Profile Score. I check your profile by hand, score it out of 100, and tell you the first thing I would fix.</p>
            <a href="/#contact" className="inline-block bg-forest text-white px-7 py-3 rounded-xl font-bold hover:bg-forest-dark transition-colors">Get my free score &rarr;</a>
            <p className="text-sm text-charcoal-light mt-4">Or call <a href={`tel:${PHONE_E164}`} className="text-forest hover:underline">{PHONE_DISPLAY}</a> or email <a href="mailto:mark@raintreems.com" className="text-forest hover:underline">mark@raintreems.com</a></p>
          </div>
        </div>
      </section>
      </main>
    </>
  );
}
