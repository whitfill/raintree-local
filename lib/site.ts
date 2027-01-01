export const SITE_URL = "https://www.raintreems.com";
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const GOOGLE_PROFILE_URL = "https://share.google/2MlT42JfNBPWM2MDJ";
export const PHONE_E164 = "+19799775900";
export const PHONE_DISPLAY = "(979) 977-5900";
export const PERSON_ID = `${SITE_URL}/#mark-whitfill`;

// Bump when the home page or location pages change in a meaningful way (used for sitemap lastmod).
export const SITE_LAST_UPDATED = "2026-12-31";

export const OFFERS = [
  { name: "A website that works", description: "A clean, fast site of up to 5 pages, set up so Google can find it. Hosting and maintenance included.", price: "195", note: "Then $49/month for hosting and maintenance" },
  { name: "Get found (SEO and AEO)", description: "Google Business Profile tune-up, SEO basics for your site, and answers AI tools can read.", price: "295" },
  { name: "Put AI to work", description: "One time-consuming task set up with affordable AI tools, plus a short how-to for your team.", price: "295" },
];

export const personLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Mark Whitfill",
  jobTitle: "Founder",
  url: `${SITE_URL}/about`,
  worksFor: { "@id": BUSINESS_ID },
  knowsAbout: ["Local SEO", "Answer engine optimization", "Google Business Profile", "Small business websites", "AI tools for small business"],
};

export function businessLd(extra: Record<string, unknown> = {}) {
  return {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: "Raintree Marketing Services",
    description: "Websites, SEO, AEO and practical AI help for small businesses in Bryan\u2013College Station and Central Texas.",
    url: SITE_URL,
    email: "mark@raintreems.com",
    telephone: PHONE_E164,
    sameAs: [GOOGLE_PROFILE_URL],
    image: `${SITE_URL}/opengraph-image.png`,
    founder: { "@id": PERSON_ID },
    areaServed: [
      { "@type": "City", name: "Bryan\u2013College Station" },
      { "@type": "City", name: "Round Top" },
      { "@type": "City", name: "Brenham" },
      { "@type": "City", name: "Bastrop" },
      { "@type": "City", name: "Fredericksburg" },
    ],
    makesOffer: OFFERS.map((o) => ({
      "@type": "Offer",
      price: o.price,
      priceCurrency: "USD",
      itemOffered: { "@type": "Service", name: o.name, description: o.description },
    })),
    ...extra,
  };
}
