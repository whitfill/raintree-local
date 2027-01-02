export interface ServiceFaq { q: string; a: string }
export interface ServiceData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  price: string; // numeric string for schema
  priceLabel: string;
  priceNote?: string;
  included: { title: string; text: string }[];
  forWho: string[];
  notIncluded: string[];
  faqs: ServiceFaq[];
}

export const services: ServiceData[] = [
  {
    slug: "websites",
    name: "A website that works",
    metaTitle: "Small Business Website in Bryan–College Station | $195 | Raintree",
    metaDescription:
      "A clean, fast website of up to 5 pages for your Bryan–College Station business: $195 to start, then $49 a month for hosting and maintenance. Free Google Profile Score to start.",
    h1: "A website that looks right on a phone and tells people what you do.",
    lead:
      "Most local businesses need a simple site: who you are, what you do, where you are and how to reach you. I build that, set it up so Google can find it, and keep it running for $49 a month.",
    price: "195",
    priceLabel: "$195 to start, then $49 a month",
    priceNote: "The monthly fee covers hosting and maintenance. It is month to month.",
    included: [
      { title: "Up to 5 pages", text: "Typically a home page, what you offer, about, and contact, plus one more page of your choice." },
      { title: "Contact and map details", text: "Your address, hours, phone and a map, so customers do not have to hunt for them." },
      { title: "Fast and phone-friendly", text: "Most people will look at your site on a phone. It is built for that first." },
      { title: "Set up so Google can find it", text: "Page titles, descriptions, a sitemap and the basic technical pieces search engines look for." },
      { title: "Hosting and maintenance", text: "Included in the monthly fee, so there is nothing for you to keep updated." },
    ],
    forWho: [
      "A business with no website, or one that is out of date or hard to use on a phone",
      "Shops, service businesses, lodging and studios that need a clear online front door",
      "Owners who want a fixed price and do not want to manage a website themselves",
    ],
    notIncluded: [
      "I do not build online stores with large catalogs. If your project is bigger than five pages, I will give you a fixed price in writing before any work starts.",
    ],
    faqs: [
      { q: "How much does a small business website cost?", a: "$195 to start for up to five pages, then $49 a month for hosting and maintenance, month to month." },
      { q: "What if I need more than five pages?", a: "I will give you a fixed price in writing before any work starts, so there are no surprises." },
      { q: "Will people be able to find my site on Google?", a: "It is set up so Google can find and read it. Ranking well for competitive searches takes more than a new site, which is what the Get found service is for." },
      { q: "Do I get to review it before it goes live?", a: "Yes. I build it, you look it over, and we make changes before it goes live." },
    ],
  },
  {
    slug: "seo-aeo",
    name: "Get found (SEO and AEO)",
    metaTitle: "Local SEO & AEO in Bryan–College Station | $295 | Raintree",
    metaDescription:
      "Get found on Google and in ChatGPT answers: Google Business Profile tune-up, SEO basics for your site, and AEO. $295 one time for Bryan–College Station businesses.",
    h1: "Show up when people ask Google or ChatGPT for a business like yours.",
    lead:
      "Customers now find local businesses two ways: a Google search, and an answer from an AI tool. I tune up how your business appears in both, for a one-time price.",
    price: "295",
    priceLabel: "$295 one time",
    included: [
      { title: "Google Business Profile tune-up", text: "Your profile is often the first thing a local customer sees. I fix the categories, hours, description, photos and details that are missing or wrong." },
      { title: "SEO basics for your site", text: "Search engine optimization: clear page titles and descriptions, headings, and the content signals that tell Google what you do and where." },
      { title: "AEO: answers AI tools can read", text: "Answer engine optimization means setting up your information so tools like ChatGPT and Google's AI answers can understand your business and mention it." },
    ],
    forWho: [
      "Businesses that have a website or profile but are not showing up when people search",
      "Shops, restaurants, home services, lodging and professional firms in Bryan–College Station and Central Texas",
      "Owners who want a clear fix list, not a long monthly retainer",
    ],
    notIncluded: [
      "No one can promise a specific Google ranking, and I do not. What I do is fix what is holding you back and make your business easy for search and AI tools to understand.",
    ],
    faqs: [
      { q: "What is AEO?", a: "Answer engine optimization. It means setting up your information so tools like ChatGPT and Google's AI answers can understand your business and mention it." },
      { q: "What is the difference between SEO and AEO?", a: "SEO helps your pages rank in a list of search results. AEO helps AI tools give your business as the answer when someone asks a question. They share a lot of the same groundwork, such as accurate, clear information about your business." },
      { q: "Do you guarantee a first-page ranking?", a: "No. Nobody honestly can. I fix the problems that hold local businesses back and tell you what I changed and why." },
      { q: "Do I need a new website first?", a: "Not always. Tell me about it when you get in touch, and I will say whether your current site is good enough to build on." },
    ],
  },
  {
    slug: "ai-help",
    name: "Put AI to work",
    metaTitle: "Practical AI Help for Small Business | $295 | Raintree",
    metaDescription:
      "Pick the one task that eats your week, such as customer inquiries or follow-ups, and I set up affordable AI tools to help with it. $295 one time, Bryan–College Station.",
    h1: "Pick the task that eats your week and let AI help with it.",
    lead:
      "You do not need a big AI project. Choose one repetitive task, and I set up tools you can afford to handle the first draft, so your time goes to customers.",
    price: "295",
    priceLabel: "$295 one time",
    included: [
      { title: "One task, set up properly", text: "Such as answering common customer questions, following up on inquiries, or drafting the routine messages you write every week." },
      { title: "Tools you can afford", text: "I use tools that fit a small business budget, not enterprise software." },
      { title: "A short how-to for your team", text: "A plain-English guide, so you and your staff can keep using it without me." },
    ],
    forWho: [
      "Owners buried in repetitive email, texts or follow-ups",
      "Small teams that want to try AI but do not know where to start",
      "Anyone who wants practical help, not a technology lecture",
    ],
    notIncluded: [
      "AI drafts, it does not replace your judgment. You stay in charge of what goes out to customers.",
    ],
    faqs: [
      { q: "What kind of task is a good fit?", a: "Anything repetitive that you do in words: replying to inquiries, follow-ups after a visit, writing product or service descriptions, or summarizing notes." },
      { q: "Do I need to be technical?", a: "No. I set it up and give you a short how-to written for non-technical people." },
      { q: "Can I do more than one task?", a: "Start with one. If it helps, we can add another later at its own price." },
      { q: "Will it cost me monthly fees?", a: "I choose tools you can afford, and I tell you what they cost before you commit. My service itself is a one-time $295." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
