export interface CityData {
  slug: string;
  city: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  h1: string;
  tagline: string;
  intro: string[];
  businessTypes: string[];
  localProblem: string;
  faqs: { q: string; a: string }[];
}

export const cities: CityData[] = [
  {
    slug: "round-top",
    city: "Round Top",
    state: "TX",
    metaTitle: "Round Top Websites & Google Help: Stay Found Between Shows | Raintree",
    metaDescription:
      "Old website? Not showing up on Google or ChatGPT? Simple fixes for Round Top businesses, priced up front. Free 20-minute checkup.",
    canonical: "https://www.raintreems.com/locations/round-top",
    h1: "The show ends. Can customers still find you?",
    tagline: "Round Top, TX: antique vendors, boutiques, lodging and more.",
    intro: [
      "The shows run twice a year, but people look you up all year. If your website is out of date, your Google listing is half-filled out, or AI tools don't mention you, buyers planning a trip find someone else. I know the show rhythm and the vendor landscape from the inside, so the fixes fit how Round Top businesses actually work.",
    ],
    businessTypes: [
      "Antique and vintage dealers",
      "Art galleries and painters",
      "Boutique fashion and jewelry vendors",
      "Bed & breakfasts and vacation rentals",
      "Restaurants and food vendors",
      "Home decor and gift shops",
      "Year-round retail in the Round Top area",
    ],
    localProblem:
      "The biggest digital gap I see with Round Top vendors: a Google Business Profile that hasn't been updated since it was created, no Pinterest presence at all, and an Instagram that goes quiet between shows. Your buyers are searching year-round. Your digital presence should be working year-round.",
    faqs: [
      {
        q: "Do I need to be a show vendor to work with you?",
        a: "No. I work with any business in or around Round Top — year-round shops, lodging, restaurants, and service businesses. But yes, I also specialize in show vendors who want to stay visible between events.",
      },
      {
        q: "What's the biggest digital gap you see with Round Top businesses?",
        a: "Pinterest. Your buyers — 85% female, planning their trips months out — are actively using Pinterest to discover vendors before the show. Most Round Top vendors have no Pinterest presence at all. That's the fastest high-impact fix I make.",
      },
      {
        q: "Can you help me show up on Google for Round Top searches?",
        a: "Yes. Between your Google Business Profile, your website, and the right content strategy, I can get your business in front of buyers searching 'Round Top antiques,' 'Round Top lodging,' and related terms.",
      },
      {
        q: "How does the checkup work for a show vendor?",
        a: "We spend 20 minutes on your Google presence, website, social accounts and Round Top Finder listing, and I tell you what to fix first before the next show.",
      },
    ],
  },

  {
    slug: "bryan-college-station",
    city: "Bryan–College Station",
    state: "TX",
    metaTitle: "Can Bryan–College Station Customers Find You? Websites, Google & AI Help | Raintree",
    metaDescription:
      "Old website? Not showing up on Google or ChatGPT? Simple fixes for Bryan–College Station businesses, priced up front. Free 20-minute checkup.",
    canonical: "https://www.raintreems.com/locations/bryan-college-station",
    h1: "Can customers in Bryan–College Station find you?",
    tagline: "Bryan–College Station, TX: local businesses that want to be found.",
    intro: [
      "I live in Bryan. When someone here needs a restaurant, a plumber or a gift, they look on their phone, and a lot of local businesses are missing, out of date or buried when it happens. I help with the three problems I hear most, and I tell you the price before I start.",
    ],
    businessTypes: [
      "Restaurants and food & beverage",
      "Local retail and boutiques",
      "Home services (HVAC, plumbing, landscaping)",
      "Professional services (law, accounting, healthcare)",
      "Real estate and property management",
      "Gyms, salons, and wellness businesses",
      "Event venues and caterers",
    ],
    localProblem:
      "The most common issue I see with Bryan–College Station small businesses: a Google Business Profile that is only half filled out, few reviews, and no plan for asking happy customers to leave one. Meanwhile a competitor with the same quality of work has many more reviews and shows up first. A complete profile and more reviews are the fastest wins in this market.",
    faqs: [
      {
        q: "Is local SEO actually worth it for a small business in BCS?",
        a: "For most small businesses, yes — especially in service categories. When someone searches 'HVAC repair Bryan TX' or 'best brunch College Station,' the businesses that show up in the top 3 of Google Maps capture the vast majority of those clicks. Getting there requires GBP optimization, reviews, and local content — all of which we do.",
      },
      {
        q: "How competitive is the Bryan–College Station market for local search?",
        a: "Moderate. It's more competitive than a small town but far less than Austin or Houston. Most small businesses here haven't fully optimized — which means the gap between doing nothing and doing the basics is large, and the payoff is real.",
      },
      {
        q: "Can you help with AI tools to save my team time?",
        a: "Yes — that's my Put AI to Work service. I pick the task that takes the most time and set up AI to help with it. Common wins: automated customer follow-ups, AI-drafted responses, scheduling automation, and meeting transcription.",
      },
    ],
  },

  {
    slug: "brenham",
    city: "Brenham",
    state: "TX",
    metaTitle: "Can Brenham Customers Find You? Websites & Google Help | Raintree",
    metaDescription:
      "Old website? Not showing up on Google or ChatGPT? Simple fixes for Brenham businesses, priced up front. Free 20-minute checkup.",
    canonical: "https://www.raintreems.com/locations/brenham",
    h1: "Visitors plan before they drive in. Can they find you?",
    tagline: "Brenham, TX: boutiques, lodging, dining and local retail.",
    intro: [
      "Many of your customers decide where to shop, stay and eat before they ever reach Main Street. If your website is old and your Google listing is thin, they book the business they can find. I help Brenham businesses that are good at what they do but haven't had time to sort out the online side.",
    ],
    businessTypes: [
      "Boutiques and specialty retail",
      "Bed & breakfasts and vacation rentals",
      "Restaurants and cafés",
      "Antique shops and dealers",
      "Wedding venues and event spaces",
      "Home decor and gift shops",
      "Local service businesses",
    ],
    localProblem:
      "The most common gap I see in Brenham: businesses with loyal local customers but almost no online presence for visitors who don't already know them. A new couple planning a day trip from Houston is searching on Google — and they're booking the B&B and the lunch spot that shows up, not the one they'd find if they drove down Main Street.",
    faqs: [
      {
        q: "My business mostly serves locals — do I still need digital marketing?",
        a: "Even businesses that are 80% local customers benefit from a strong Google presence. When locals search for a restaurant, a gift for someone, or a service provider, they're searching on Google. And if visitors are any part of your revenue, digital is non-negotiable.",
      },
      {
        q: "What's the fastest win for a Brenham small business?",
        a: "Google Business Profile optimization. Most businesses in Brenham have incomplete profiles — missing hours, no recent photos, few reviews, no posts. A fully optimized GBP starts showing results within 30–60 days and costs nothing beyond the time to set it up right.",
      },
      {
        q: "Can you help with getting more Google reviews?",
        a: "Yes — that's one of the first things I address. I build a simple review request system that makes it easy to ask happy customers and dramatically increases the percentage who follow through.",
      },
    ],
  },

  {
    slug: "bastrop",
    city: "Bastrop",
    state: "TX",
    metaTitle: "Can Bastrop Customers Find You? Websites & Google Help | Raintree",
    metaDescription:
      "Old website? Not showing up on Google or ChatGPT? Simple fixes for Bastrop businesses, priced up front. Free 20-minute checkup.",
    canonical: "https://www.raintreems.com/locations/bastrop",
    h1: "Bastrop is growing. Can new customers find you?",
    tagline: "Bastrop, TX: local businesses in a growing community.",
    intro: [
      "Newcomers to Bastrop don't have a neighbor to ask, so they search on Google and ChatGPT. If your website is old or missing and your listing is thin, they find someone else. I help Bastrop businesses fix that with simple work at a set price.",
    ],
    businessTypes: [
      "Restaurants and food & beverage",
      "Home services (contractors, HVAC, landscaping)",
      "Retail shops and boutiques",
      "Health and wellness businesses",
      "Real estate and property services",
      "Professional services",
      "Entertainment and recreation",
    ],
    localProblem:
      "The biggest opportunity in Bastrop right now: most established local businesses are underoptimized for search, while new residents are searching constantly. Whoever gets to the top of Google Maps for their category first tends to stay there. The cost of waiting is market position that's hard to recover once a competitor claims it.",
    faqs: [
      {
        q: "My business has been here for years and does fine on referrals. Why do I need this?",
        a: "Referrals are your most loyal customers. But Bastrop's growth means a new population of buyers who don't have referral networks yet — they're searching on Google. If you're not there, a newer competitor captures them first. And once a buyer has a relationship with a business, they rarely switch.",
      },
      {
        q: "How long does it take to see results from local SEO?",
        a: "Google Business Profile improvements typically show movement in 30–60 days. For organic search rankings, 3–6 months for meaningful progress. The businesses in Bastrop that start now will be well-positioned when the market gets more competitive.",
      },
      {
        q: "Do you do AI and automation consulting for service businesses?",
        a: "Yes. My Put AI to Work service is a great fit for home services, professional services, and any business where the owner or team is handling customer communication manually. Automated follow-ups, AI-assisted scheduling, and basic chatbots can free up 5–10 hours a week for the typical service business.",
      },
    ],
  },

  {
    slug: "fredericksburg",
    city: "Fredericksburg",
    state: "TX",
    metaTitle: "Fredericksburg Websites & Google Help: Get Found by Visitors | Raintree",
    metaDescription:
      "Old website? Not showing up on Google or ChatGPT? Simple fixes for Fredericksburg businesses, priced up front. Free 20-minute checkup.",
    canonical: "https://www.raintreems.com/locations/fredericksburg",
    h1: "Visitors research for weeks. Do you show up?",
    tagline: "Fredericksburg, TX: wineries, boutiques, lodging and dining.",
    intro: [
      "Visitors plan a Fredericksburg trip online before they arrive, and the businesses they can find are the ones they visit. I help with the website, the Google listing and the AI answers so planning visitors can find you. Fredericksburg is outside my home area, so I'm glad to talk it through first.",
    ],
    businessTypes: [
      "Wineries and tasting rooms",
      "Boutiques and specialty retail",
      "Bed & breakfasts and vacation rentals",
      "Restaurants and dining",
      "Art galleries",
      "Outdoor recreation and tour operators",
      "Spas and wellness businesses",
    ],
    localProblem:
      "Fredericksburg's biggest underutilized digital channel: Pinterest. Visitors to the Hill Country are overwhelmingly using Pinterest in trip-planning mode — searching for 'Fredericksburg winery itinerary,' 'Fredericksburg shopping,' and 'Hill Country road trip.' The businesses with a curated Pinterest presence are getting discovered weeks before the trip. Most Fredericksburg businesses have no pins at all.",
    faqs: [
      {
        q: "Is Pinterest really worth it for a Fredericksburg business?",
        a: "For tourism-dependent businesses, yes — it's one of the highest-ROI digital investments. Pinterest users in this demographic are actively searching for trip inspiration and saving places they plan to visit. A consistent Pinterest strategy puts your business in front of buyers 60–90 days before they arrive.",
      },
      {
        q: "How do I compete with the bigger wineries that have full marketing teams?",
        a: "By being better at the local digital details that big operations often overlook: responding to every review, keeping photos fresh, posting consistently, and showing up for the long-tail searches buyers use when planning. Local SEO rewards consistency and specificity more than budget.",
      },
      {
        q: "Can you help with Google reviews for a seasonal business?",
        a: "Yes. I build review request systems timed to your customer touchpoints — checkout, follow-up email, post-visit text. The goal is a consistent trickle of new reviews year-round so your rating stays visible and your review count keeps growing.",
      },
      {
        q: "Do you work with lodging properties specifically?",
        a: "Yes. B&Bs, vacation rentals, and boutique lodging have specific digital needs: Google Business Profile optimization for lodging categories, booking platform presence, and content that captures searches like 'Fredericksburg B&B' and 'Hill Country getaway.' I know this sector.",
      },
    ],
  },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find((c) => c.slug === slug);
}
