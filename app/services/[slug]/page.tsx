import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { services, getService } from "@/lib/services";
import { businessLd, personLd, BUSINESS_ID, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const url = `${SITE_URL}/services/${s.slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url, type: "website", siteName: "Raintree Marketing Services" },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const url = `${SITE_URL}/services/${s.slug}`;
  const others = services.filter((x) => x.slug !== s.slug);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessLd(),
      personLd,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        description: s.metaDescription,
        url,
        provider: { "@id": BUSINESS_ID },
        areaServed: { "@type": "City", name: "Bryan–College Station" },
        offers: { "@type": "Offer", price: s.price, priceCurrency: "USD", url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Raintree Marketing Services", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: s.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />

      <main>

      <section className="bg-forest-dark text-white pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-white/70 text-sm mb-5">
            <a href="/" className="hover:text-white">Raintree Marketing Services</a> <span className="mx-2">/</span> <span>{s.name}</span>
          </p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl">{s.h1}</h1>
          <p className="text-lg text-white/75 mt-5 max-w-2xl leading-relaxed">{s.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <p className="text-3xl font-bold text-brass-light">{s.priceLabel}</p>
            <a href={`/#contact-${s.slug === "websites" ? "website" : s.slug === "ai-help" ? "ai" : "score"}`} className="inline-block bg-gold text-forest-dark px-7 py-3.5 rounded-xl font-bold hover:bg-gold-dark transition-colors">Get my free Google score &rarr;</a>
          </div>
          {s.priceNote && <p className="text-sm text-white/60 mt-3">{s.priceNote}</p>}
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-8">What is included</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {s.included.map((i) => (
              <li key={i.title} className="bg-white rounded-xl border border-forest/10 p-5">
                <h3 className="font-bold text-charcoal">{i.title}</h3>
                <p className="text-charcoal-light text-sm leading-relaxed mt-2">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-bold text-charcoal mb-4">Who it is for</h2>
            <ul className="space-y-3 text-charcoal-light leading-relaxed">
              {s.forWho.map((w) => <li key={w} className="flex gap-2"><span className="text-forest">✓</span>{w}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal mb-4">Good to know</h2>
            <ul className="space-y-3 text-charcoal-light leading-relaxed">
              {s.notIncluded.map((w) => <li key={w}>{w}</li>)}
            </ul>
            <p className="text-charcoal-light leading-relaxed mt-3">Not sure where to start? The checkup is free, and I will tell you the first thing I would fix.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-off-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-charcoal mb-6 text-center">Common questions</h2>
          <div className="space-y-3">
            {s.faqs.map((f) => (
              <details key={f.q} className="border border-forest/10 rounded-xl bg-white">
                <summary className="px-6 py-4 font-semibold text-charcoal cursor-pointer list-none">{f.q}</summary>
                <p className="px-6 pb-4 text-charcoal-light leading-relaxed text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-charcoal-light mb-4">Also from Raintree Marketing Services</p>
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {others.map((o) => (
              <a key={o.slug} href={`/services/${o.slug}`} className="px-5 py-2 border border-forest/20 rounded-full text-forest font-semibold text-sm hover:bg-forest hover:text-white transition-colors">{o.name}</a>
            ))}
            <a href="/about" className="px-5 py-2 border border-forest/20 rounded-full text-forest font-semibold text-sm hover:bg-forest hover:text-white transition-colors">About Mark</a>
          </div>
          <p className="text-sm text-charcoal-light">
            Serving <a href="/locations/bryan-college-station" className="text-forest hover:underline">Bryan–College Station</a>,{" "}
            <a href="/locations/round-top" className="text-forest hover:underline">Round Top</a>,{" "}
            <a href="/locations/brenham" className="text-forest hover:underline">Brenham</a>,{" "}
            <a href="/locations/bastrop" className="text-forest hover:underline">Bastrop</a> and{" "}
            <a href="/locations/fredericksburg" className="text-forest hover:underline">Fredericksburg</a>.
          </p>
        </div>
      </section>
      </main>
    </>
  );
}
