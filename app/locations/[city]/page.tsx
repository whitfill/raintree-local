import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import { BRYAN_PHOTOS } from "@/lib/bryan-photos";
import { PROBLEMS } from "@/lib/problems";
import { cities, getCityBySlug } from "../data";
import { businessLd, personLd, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const data = getCityBySlug(slug);
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: data.canonical },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: data.canonical,
      type: "website",
      siteName: "Raintree Marketing Services",
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const data = getCityBySlug(slug);
  if (!data) notFound();

  const ldJson = {
    "@context": "https://schema.org",
    "@graph": [
      businessLd({
        description: data.metaDescription,
        url: data.canonical,
        areaServed: { "@type": "City", name: data.city, containedInPlace: { "@type": "State", name: "Texas" } },
      }),
      personLd,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Raintree Marketing Services", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `${data.city}, ${data.state}`, item: data.canonical },
        ],
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <SiteNav />

      <main>

      {/* Hero */}
      <section className="relative bg-forest text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #6B8A3A 0%, transparent 50%), radial-gradient(circle at 80% 50%, #96D2D2 0%, transparent 50%)" }} />
        <div className="relative max-w-4xl mx-auto px-6">
          {/* Breadcrumb */}
          <p className="text-white/70 text-sm mb-6">
            <a href="/" className="hover:text-white/80 transition-colors">Raintree Marketing Services</a>
            <span className="mx-2">/</span>
            <span>{data.city}, {data.state}</span>
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 max-w-3xl">
            {data.h1}
          </h1>
          <p className="text-lg text-white/80 mb-4">Website old or missing? Not showing up on Google or ChatGPT? Buried in repetitive work? I fix that for {data.city} businesses in plain English, with the price up front.</p>
          <p className="text-sm text-white/70 mb-4">{data.tagline}</p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href="/#contact" className="inline-block bg-gold text-forest-dark px-7 py-4 rounded-xl font-bold text-base hover:bg-gold-dark transition-colors shadow-lg">
              Get my free Google score &rarr;
            </a>
            <a href="#services" className="inline-block bg-white/15 border border-white/30 text-white px-7 py-4 rounded-xl font-bold text-base hover:bg-white/25 transition-colors">
              See the three fixes
            </a>
          </div>
          <p className="text-sm text-white/70 mt-5">No obligation. Prices up front.</p>
        </div>
      </section>

      {/* Local Intro */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-forest text-xs font-semibold uppercase tracking-[0.2em]">{data.city}</span>
          <div className="mt-4 space-y-5 text-charcoal-light text-lg leading-relaxed">
            {data.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {data.slug === "bryan-college-station" && (
        <section className="pb-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid grid-cols-2 gap-3">
              {BRYAN_PHOTOS.map((p) => (
                <figure key={p.src} className="overflow-hidden rounded-xl border border-forest/10 bg-off-white">
                  <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 896px) 440px, 50vw" className="w-full aspect-[4/3] object-cover" style={{ objectPosition: p.position }} />
                  <figcaption className="px-3 py-2 text-xs text-charcoal-light">{p.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="text-xs text-charcoal-light mt-3">Downtown Bryan, photographed by Mark Whitfill.</p>
          </div>
        </section>
      )}

      {/* Problems and fixes */}
      <section id="services" className="py-16 bg-forest/5 scroll-mt-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-charcoal mb-2 text-center">Which of these sounds like you?</h2>
          <p className="text-charcoal-light text-center mb-10">Pick the one that&apos;s costing you the most. Start small.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {PROBLEMS.map((p) => (
              <div key={p.slug} className="bg-white rounded-xl border border-forest/15 p-6 flex flex-col">
                <h3 className="text-lg font-bold text-charcoal leading-snug">&ldquo;{p.quote}&rdquo;</h3>
                <p className="text-charcoal-light text-sm mt-3 leading-relaxed"><strong className="text-charcoal">It costs you:</strong> {p.cost}</p>
                <p className="text-charcoal-light text-sm mt-3 leading-relaxed"><strong className="text-charcoal">What I do:</strong> {p.fix}</p>
                <p className="text-3xl font-bold text-forest mt-auto pt-5">{p.price}<span className="text-sm font-normal text-charcoal-light">{p.term}</span></p>
                <a href={`/services/${p.slug}`} className="mt-2 text-forest font-semibold text-sm hover:underline">What is included &rarr;</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-forest text-xs font-semibold uppercase tracking-[0.2em]">The Gap</span>
          <h2 className="text-2xl font-bold text-charcoal mt-3 mb-5">What I see most in {data.city}</h2>
          <p className="text-charcoal-light text-lg leading-relaxed">{data.localProblem}</p>
        </div>
      </section>

      {/* Business Types */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid gap-12 items-start">
            <div>
              <span className="text-forest text-xs font-semibold uppercase tracking-[0.2em]">Who I Serve</span>
              <h2 className="text-2xl font-bold text-charcoal mt-3 mb-6">{data.city} businesses I work with</h2>
              <ul className="space-y-3">
                {data.businessTypes.map((type) => (
                  <li key={type} className="flex items-center gap-3 text-charcoal-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-charcoal mb-8 text-center">Questions about {data.city} specifically</h2>
          <div className="space-y-3">
            {data.faqs.map((faq) => (
              <details key={faq.q} className="border border-forest/10 rounded-xl bg-white">
                <summary className="px-6 py-4 font-bold text-charcoal cursor-pointer hover:text-forest transition-colors">{faq.q}</summary>
                <p className="px-6 pb-4 text-charcoal-light leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest text-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-5">Start with a free Google Profile Score.</h2>
          <p className="text-white/70 text-lg mb-8">I check your profile by hand, score it out of 100, and tell you the first thing I would fix. No obligation.</p>
          <a href="/#contact" className="inline-block bg-gold text-forest-dark px-8 py-4 rounded-xl font-bold hover:bg-gold-dark transition-colors">
            Get my free score &rarr;
          </a>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="bg-forest-dark text-white/70 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Raintree Marketing Services. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/" className="hover:text-white/60 transition-colors">Home</a>
            <a href="mailto:mark@raintreems.com" className="hover:text-forest transition-colors">mark@raintreems.com</a>
          </div>
        </div>
      </footer>
    </>
  );
}
