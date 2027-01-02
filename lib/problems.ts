// The three owner problems the site is organised around. Prices and terms
// match lib/services.ts and lib/site.ts; change them in all places together.
export interface Problem {
  slug: string; // /services/<slug>
  quote: string; // the problem, in the owner's words
  cost: string; // what it costs them
  fix: string; // what I do
  get: string[]; // what they get
  price: string;
  term: string;
  icon: string;
  color: string;
  cta: string; // button label on the home page card
}

export const PROBLEMS: Problem[] = [
  {
    slug: "websites",
    quote: "My website is old, or I don't have one.",
    cost: "Someone hears about you, looks you up on their phone, and finds nothing, or a page that is hard to read. They call the next business.",
    fix: "I build a clean, fast site that reads well on a phone, with your address, hours, phone and map. I set it up so Google can find it, and I host and maintain it.",
    get: ["Up to 5 pages", "Contact and map details", "Hosting and maintenance. Month to month, and you own your domain and content."],
    price: "$195",
    term: " to start, then $49/month",
    icon: "window",
    color: "bg-forest",
    cta: "Ask about a website",
  },
  {
    slug: "seo-aeo",
    quote: "People can't find me on Google or ChatGPT.",
    cost: "When someone asks Google or ChatGPT for a business like yours, your competitors come up and you don't. You never find out about the customers you missed.",
    fix: "I tune up your Google Business Profile and your site's basics, then set up your information so AI tools can read it and mention you.",
    get: ["Google Business Profile tune-up", "SEO basics for your site", "AEO: answers AI tools can read"],
    price: "$295",
    term: " one time",
    icon: "search",
    color: "bg-teal-deep",
    cta: "Get my free score first",
  },
  {
    slug: "ai-help",
    quote: "I'm buried in repetitive work.",
    cost: "You answer the same questions and send the same follow-ups by hand. That takes your evenings and time you could spend on customers.",
    fix: "You pick the one task that eats your week. I set up AI to handle the repetitive part with tools you can afford, and I show your team how it works.",
    get: ["One task set up, such as inquiries or follow-ups", "Uses tools you can afford", "A short how-to for your team"],
    price: "$295",
    term: " one time",
    icon: "spark",
    color: "bg-clay",
    cta: "Ask about a task",
  },
];
