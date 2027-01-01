import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { BRYAN_PHOTOS } from "@/lib/bryan-photos";
import { businessLd, personLd, SITE_URL } from "@/lib/site";

const WORK = [
  { name: "Round Top Finder", img: "round-top-finder", url: "https://roundtopfinder.com", text: "Visitor guide and search for the Round Top antique show." },
  { name: "Brimfield Finder", img: "brimfield-finder", url: "https://brimfieldfinder.com", text: "Show guide with a map that works with no signal." },
  { name: "Raintree POS", img: "raintree-pos", url: "https://4raintree.com", text: "Point-of-sale software for antique malls." },
  { name: "Raintree Networks", img: "raintree-networks", url: "https://raintreenetworks.com", text: "Business site for Starlink, networking and phone services." },
  { name: "Aunt Paula", img: "aunt-paula", url: "https://auntpaula.org", text: "A Bible reading site with room for hard questions." },
  { name: "Houston Cards", img: "houston-cards", url: "https://baseball.markwhitfill.com", text: "Baseball history and a card collection checklist." },
];

const FAQS = [
              { q: "What happens in the free checkup?", a: "We spend 20 minutes looking at how your business shows up on Google and in AI answers, and I tell you the first thing I would fix. No obligation." },
              { q: "What is AEO?", a: "Answer engine optimization. It means setting up your information so tools like ChatGPT and Google's AI answers can understand your business and mention it." },
              { q: "Do I have to sign up for a monthly plan?", a: "Only for a website: $195 to start, then $49 a month for hosting and maintenance, month to month. Get found and Put AI to work are one-time prices." },
              { q: "What if my project is bigger than these?", a: "I will give you a fixed price in writing before any work starts." },
              { q: "Do you only work in Bryan and College Station?", a: "That is home, and where I focus. I am glad to talk with businesses elsewhere in Central Texas." },
];

export default function HomePage() {
  return (
    <>
      {/* ── Structured Data ─────────────────────────────────────────────── */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          businessLd(),
          personLd,
          { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Raintree Marketing Services", publisher: { "@id": `${SITE_URL}/#business` } },
          { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ],
      }) }} />

      <SiteNav />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <header className="relative bg-forest-dark text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b-4 border-brass">
        <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brass-light text-xs font-bold uppercase tracking-[0.25em] mb-5 flex items-center gap-3"><span className="h-px w-12 bg-brass" />Bryan–College Station</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Websites and AI help for local businesses, in plain English.</h1>
            <p className="text-lg text-white/80 mb-8">Get a website that works, show up when people ask Google or ChatGPT, and hand your most repetitive task to AI. Simple prices, no jargon.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="text-center bg-brass text-forest-dark px-7 py-4 rounded-md font-bold hover:bg-brass-light">Get a free 20-minute checkup</a>
              <a href="#work" className="text-center border border-brass-light/60 px-7 py-4 rounded-md font-bold hover:bg-white/10">See sites I&apos;ve built</a>
            </div>
          </div>
          <div className="relative hidden sm:block pb-10" aria-hidden="true">
            <Image src="/work/round-top-finder.jpg" alt="" width={960} height={600} priority className="w-[85%] rounded-xl shadow-2xl border border-white/20" />
            <Image src="/work/brimfield-finder.jpg" alt="" width={960} height={600} priority className="absolute bottom-0 right-0 w-[60%] rounded-xl shadow-2xl border border-white/20" />
          </div>
        </div>
      </header>

      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section id="services" className="py-20 bg-off-white scroll-mt-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">What I do</h2>
            <p className="text-charcoal-light mt-3 text-lg">Pick one. Start small.</p>
          </div>
          <div id="pricing" className="grid md:grid-cols-3 gap-5">
            {[
              { title: "A website that works", icon: "window", color: "bg-forest", price: "$195", term: " to start, then $49/month", body: "A clean, fast site that looks right on a phone and tells people what you do.", items: ["Up to 5 pages", "Contact and map details", "Set up so Google can find it"] },
              { title: "Get found", icon: "search", color: "bg-teal-deep", price: "$295", body: "Show up when people ask Google or ChatGPT for a business like yours.", items: ["Google Business Profile tune-up", "SEO basics for your site", "AEO: answers AI tools can read"] },
              { title: "Put AI to work", icon: "spark", color: "bg-clay", price: "$295", body: "Pick the task that eats your week and I set up AI to help with it.", items: ["One task, such as inquiries or follow-ups", "Uses tools you can afford", "A short how-to for your team"] },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-xl border border-brass/40 shadow-sm flex flex-col overflow-hidden">
                <div className={`${s.color} text-white px-7 py-6 flex items-center gap-4`}><span className="text-brass-light"><Icon name={s.icon} size={36} /></span><h3 className="text-2xl font-semibold">{s.title}</h3></div>
                <div className="p-7 flex flex-col grow">
                <p className="text-4xl font-bold text-forest">{s.price}<span className="text-sm font-normal text-charcoal-light">{s.term ?? " one time"}</span></p>
                <p className="text-charcoal-light mt-3 mb-4 leading-relaxed">{s.body}</p>
                <ul className="space-y-2 text-sm text-charcoal-light mb-6">
                  {s.items.map((i) => <li key={i} className="flex gap-2"><span className="text-forest">✓</span>{i}</li>)}
                </ul>
                <a href="#contact" className="mt-auto block text-center border-2 border-forest text-forest py-2.5 rounded-xl font-bold text-sm hover:bg-forest hover:text-white transition-colors">Ask about this</a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-charcoal mt-8">
            <strong>Website hosting and maintenance, $49 a month:</strong> hosting, security updates and up to 30 minutes of small changes. Month to month. You own your domain and content.
          </p>
          <p className="text-center text-sm text-charcoal-light mt-3">
            Run an antique mall or sell at shows? See <a href="https://4raintree.com" className="text-forest underline">Raintree POS at 4raintree.com</a>.
          </p>
        </div>
      </section>

      {/* ── Sites I've built ─────────────────────────────────────────────── */}
      <section id="work" className="py-20 bg-white scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">Sites I&apos;ve built</h2>
            <p className="text-charcoal-light mt-3 text-lg">These are live. Open any of them.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORK.map((w) => (
              <a key={w.url} href={w.url} target="_blank" rel="noopener" className="group rounded-2xl overflow-hidden border border-forest/15 bg-off-white hover:shadow-lg transition-shadow">
                <Image src={`/work/${w.img}.jpg`} alt={`Home page of ${w.name}`} width={960} height={600} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="w-full h-auto" />
                <div className="p-5">
                  <h3 className="font-bold text-charcoal group-hover:text-forest">{w.name} ↗</h3>
                  <p className="text-sm text-charcoal-light mt-1">{w.text}</p>
                </div>
              </a>
            ))}
          </div>
          <p className="text-center text-sm text-charcoal-light mt-8">I also build private apps for my own use, such as a Bible study tool and a Spanish learning dashboard.</p>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-off-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-charcoal text-center mb-10">How it works</h2>
          <ol className="grid md:grid-cols-3 gap-5">
            {[
              ["Free checkup", "We spend 20 minutes on how your business shows up today, and I tell you the first thing I would fix."],
              ["Pick one thing", "A website, getting found, or one task for AI. You know the price before I start."],
              ["See it, then launch", "I build it, you look it over, and we make changes before it goes live."],
            ].map(([title, text], i) => (
              <li key={title} className="bg-white rounded-2xl p-6 border border-forest/10">
                <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-forest text-white font-bold">{i + 1}</span>
                <h3 className="text-lg font-bold text-charcoal mt-4">{title}</h3>
                <p className="text-charcoal-light mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Who We Help ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-charcoal-light text-xs font-bold uppercase tracking-[0.25em]">Who I Work With</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mt-3">Built for Bryan–College Station businesses.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "Consignment & Antique Stores", icon: "store" },
              { label: "Home Services (HVAC, Plumbing)", icon: "wrench" },
              { label: "Boutique Lodging & B&Bs", icon: "bed" },
              { label: "Jewelry & Specialty Retail", icon: "gem" },
              { label: "Art Galleries & Creative Studios", icon: "frame" },
              { label: "Home Décor & Gift Shops", icon: "gift" },
              { label: "Restaurants & Food Businesses", icon: "fork" },
              { label: "Real Estate Professionals", icon: "home" },
              { label: "Professional Services Firms", icon: "briefcase" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between bg-off-white border border-forest/8 rounded-xl px-5 py-4 hover:border-forest/25 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-brass-dark shrink-0"><Icon name={item.icon} size={26} /></span>
                  <span className="font-medium text-charcoal text-sm">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-6 mt-10 grid grid-cols-3 gap-3">
          {[BRYAN_PHOTOS[0], BRYAN_PHOTOS[2], BRYAN_PHOTOS[1]].map((p) => (
            <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 1024px) 330px, 33vw" className="w-full aspect-[4/3] object-cover rounded-xl border border-forest/10" style={{ objectPosition: p.position }} />
          ))}
        </div>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 bg-forest-dark text-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-brass-light text-xs font-bold uppercase tracking-[0.25em]">About</span>
            <h2 className="text-3xl font-bold mt-3">Built inside the community it serves.</h2>
          </div>
          <div className="text-white/75 text-lg leading-relaxed space-y-4">
            <p>I spent a decade running Round Top Wifi — the wireless internet infrastructure for the show grounds. That means I know this community from the inside: the vendors, the venues, the show rhythm, what these businesses actually need. I&apos;m not a marketing agency that found Round Top in a Google search.</p>
            <p>I live in Bryan. Websites, search and AI confuse a lot of business owners, and clearing that up is what I enjoy. Raintree Marketing Services does that work at a price a local business can say yes to.</p>
          </div>
          <p className="text-sm text-white/70 mt-8 pt-6 border-t border-white/10">
            <strong className="text-white/60">Mark Whitfill</strong> &nbsp;·&nbsp; Founder, Raintree Marketing Services &nbsp;·&nbsp; Central Texas &nbsp;·&nbsp; mark@raintreems.com
          </p>
        </div>
      </section>

      {/* ── Case Study ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-off-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-forest text-xs font-bold uppercase tracking-[0.25em]">Client example</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mt-3">Helping a shop get found.</h2>
          </div>
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-forest/10 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-forest text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Case Study</span>
              <span className="text-charcoal-light text-sm">Boga Rugs — San Francisco, CA</span>
            </div>
            <h3 className="text-lg font-bold text-charcoal mb-2">Oriental rug cleaning and retail</h3>
            <p className="text-charcoal-light leading-relaxed mb-5">Boga Rugs had loyal customers but almost no digital presence — incomplete GBP, minimal reviews, and zero ranking for the searches their ideal customers were making.</p>
            <ul className="space-y-2 text-sm text-charcoal-light mb-6">
              {[
                "Complete GBP audit and optimization",
                "10 neighborhood-specific landing pages targeting SF search terms",
                "Local SEO content targeting interior designer searches",
                "Review generation system to build trust signals",
              ].map(i => <li key={i} className="flex items-start gap-2"><span className="text-forest mt-0.5">✓</span>{i}</li>)}
            </ul>
            <div className="bg-forest/5 rounded-xl p-5">
              <p className="text-charcoal leading-relaxed text-sm">Within 30 days: fully optimized GBP, city-specific pages live, and a content calendar running.</p>
              <p className="text-xs text-charcoal-light mt-3 italic">References provided upon request.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-charcoal mb-8 text-center">Common Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="border border-forest/10 rounded-xl bg-off-white group">
                <summary className="px-6 py-4 font-semibold text-charcoal cursor-pointer hover:text-forest transition-colors list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-charcoal-light group-open:rotate-180 transition-transform text-sm">▾</span>
                </summary>
                <p className="px-6 pb-4 text-charcoal-light leading-relaxed text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-forest-dark text-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-brass-light text-xs font-bold uppercase tracking-[0.25em]">Free checkup</span>
              <h2 className="text-3xl font-bold mt-3 mb-4">Tell me what you need.</h2>
              <p className="text-white/70 leading-relaxed mb-6">Tell me about your business and what is bugging you. I&apos;ll get back to you within one business day.</p>
              <div className="space-y-3 text-sm text-white/60">
                <p>📧 mark@raintreems.com</p>
                <p>📍 Bryan, TX &nbsp;·&nbsp; Serving the Brazos Valley</p>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── Service Areas ────────────────────────────────────────────────── */}
      <section className="py-14 bg-off-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-charcoal-light text-sm mb-4">Based in Bryan–College Station. Also serving nearby Central Texas towns.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Bryan–College Station", "Round Top", "Brenham", "Bastrop", "Fredericksburg"].map((loc) => (
              <a key={loc} href={`/locations/${loc.toLowerCase().replace(/[–\s]+/g, '-')}`}
                className="px-4 py-1.5 border border-forest/15 rounded-full text-xs text-charcoal-mid hover:border-forest hover:text-forest hover:bg-white transition-all">
                {loc}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="bg-forest-dark text-white/70 py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white/70">Raintree</span>
            <span className="text-white/50">·</span>
            <span>Marketing Services</span>
            <span className="text-white/50">·</span>
            <a href="https://4raintree.com" className="hover:text-rain">Raintree POS</a>
          </div>
          <div className="flex items-center gap-6">
            <a href="/blog" className="hover:text-white/60 transition-colors">Blog</a>
            <a href="mailto:mark@raintreems.com" className="hover:text-rain transition-colors">mark@raintreems.com</a>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
