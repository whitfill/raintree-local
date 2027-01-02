import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import ScoreForm from "@/components/ScoreForm";
import Icon from "@/components/Icon";
import { BRYAN_PHOTOS } from "@/lib/bryan-photos";
import { PROBLEMS } from "@/lib/problems";
import { WORK } from "@/lib/work";
import { businessLd, personLd, SITE_URL, PHONE_E164, PHONE_DISPLAY, GOOGLE_PROFILE_URL } from "@/lib/site";

const FAQS = [
  { q: "What is the free Google Profile Score?", a: "I look at your Google Business Profile the way a customer would, check 10 things, and score it out of 100. You get the score, what is working, and the first thing I would fix. The scoring is mine, not Google's." },
  { q: "What happens in the free checkup?", a: "It is a free 20-minute call to go over your score. We look at how your business shows up on Google and in AI answers, and I tell you the first thing I would fix. No obligation." },
  { q: "What is AEO?", a: "Answer engine optimization. It means setting up your information so tools like ChatGPT and Google's AI answers can understand your business and mention it." },
  { q: "Do I have to sign up for a monthly plan?", a: "Only for a website: $195 to start, then $49 a month for hosting and maintenance, month to month. Get found and Put AI to work are one-time prices." },
  { q: "Not sure which of the three I need?", a: "Start with the free Google Profile Score. Tell me what is bugging you and I will tell you which one to start with." },
  { q: "Can you get me to number one on Google?", a: "No one can promise that, and Google doesn't sell higher local rankings. I can make your information complete, accurate and easy to understand, which gives you a better chance of showing up." },
  { q: "What if my project is bigger than these?", a: "I will give you a fixed price in writing before any work starts." },
  { q: "Do you only work in Bryan and College Station?", a: "That is home, and where I focus. I am glad to talk with businesses elsewhere in Central Texas." },
];

const FEATURED = ["Raintree Networks", "Round Top Finder", "Raintree POS"];
const featured = FEATURED.map((n) => WORK.find((w) => w.name === n)!);
const more = WORK.filter((w) => !FEATURED.includes(w.name));

const LABEL = "text-xs font-bold uppercase tracking-wider text-charcoal-light";

function WorkCard({ w }: { w: (typeof WORK)[number] }) {
  return (
    <a href={w.url} target="_blank" rel="noopener" className="group rounded-2xl overflow-hidden border border-forest/15 bg-off-white hover:shadow-lg transition-shadow">
      <Image src={`/work/${w.img}.jpg`} alt={`Home page of ${w.name}`} width={960} height={600} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="w-full h-auto" />
      <div className="p-5">
        <h3 className="font-bold text-charcoal group-hover:text-forest">{w.name} ↗</h3>
        <p className="text-sm text-charcoal-light mt-1">{w.text}</p>
      </div>
    </a>
  );
}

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

      <main>

      {/* ── 2. Hero ──────────────────────────────────────────────────────── */}
      <header className="relative bg-forest-dark text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b-4 border-brass">
        <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brass-light text-xs font-bold uppercase tracking-[0.25em] mb-5 flex items-center gap-3"><span className="h-px w-12 bg-brass shrink-0" />Bryan–College Station websites, Google and AI help</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Can customers find you?</h1>
            <p className="text-lg text-white/80 mb-8">Find out free. I&apos;ll check your Google Business Profile by hand, score it out of 100, and tell you the first thing I would fix. Plain English, no obligation.</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a href="#contact" className="text-center bg-brass text-forest-dark px-7 py-4 rounded-md font-bold hover:bg-brass-light">Get my free score</a>
              <a href={`tel:${PHONE_E164}`} className="text-center sm:text-left text-white underline underline-offset-4 decoration-brass-light/70 hover:decoration-white">Or call me: {PHONE_DISPLAY}</a>
            </div>
            <p className="text-sm text-white/70 mt-5">Done by me in Bryan. Back to you within one business day.</p>
          </div>
          <div id="score" className="scroll-mt-24">
            <ScoreForm compact idPrefix="hero" />
          </div>
        </div>
      </header>

      {/* ── 3. Three problems ────────────────────────────────────────────── */}
      <section id="services" className="py-20 bg-off-white scroll-mt-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">Which of these sounds like you?</h2>
            <p className="text-charcoal-light mt-3 text-lg">Pick the one that&apos;s costing you the most. Start small.</p>
          </div>
          <div id="pricing" className="grid md:grid-cols-3 gap-5">
            {PROBLEMS.map((s) => (
              <div key={s.slug} className="bg-white rounded-xl border border-brass/40 shadow-sm flex flex-col overflow-hidden">
                <div className={`${s.color} text-white px-7 py-6 flex items-start gap-4 md:min-h-[9.5rem]`}><span className="text-brass-light shrink-0 mt-1"><Icon name={s.icon} size={32} /></span><h3 className="text-xl font-semibold leading-snug">&ldquo;{s.quote}&rdquo;</h3></div>
                <div className="p-7 flex flex-col grow">
                <p className={LABEL}>What it costs you</p>
                <p className="text-charcoal-light mt-1 mb-4 leading-relaxed">{s.cost}</p>
                <p className={LABEL}>What I do</p>
                <p className="text-charcoal-light mt-1 mb-4 leading-relaxed">{s.fix}</p>
                <p className={`${LABEL} mb-2`}>What you get</p>
                <ul className="space-y-2 text-sm text-charcoal-light mb-6">
                  {s.get.map((i) => <li key={i} className="flex gap-2"><span className="text-forest">✓</span>{i}</li>)}
                </ul>
                <p className="text-4xl font-bold text-forest mt-auto">{s.price}<span className="text-sm font-normal text-charcoal-light">{s.term}</span></p>
                <a href={`/services/${s.slug}`} className="mt-3 mb-3 block text-center text-forest font-semibold text-sm hover:underline">What is included &rarr;</a>
                <a href="#contact" className="block text-center border-2 border-forest text-forest py-2.5 rounded-xl font-bold text-sm hover:bg-forest hover:text-white transition-colors">{s.cta}</a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-charcoal mt-8">
            <strong>Website hosting and maintenance, $49 a month:</strong> hosting, security updates and up to 30 minutes of small changes. Month to month. You own your domain and content.
          </p>
          <p className="text-center text-charcoal mt-3">Bigger project? You get a fixed price in writing before any work starts.</p>
        </div>
      </section>

      {/* ── 4. Free score form ───────────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-forest-dark text-white scroll-mt-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-brass-light text-xs font-bold uppercase tracking-[0.25em]">Free Google Profile Score</span>
              <h2 className="text-3xl font-bold mt-3 mb-4">Get your free Google Profile Score</h2>
              <p className="text-white/80 leading-relaxed mb-6">Tell me your business name and where to send it. I&apos;ll do the rest.</p>
              <div className="space-y-3 text-sm text-white/70">
                <p>📞 <a href={`tel:${PHONE_E164}`} className="hover:text-white">{PHONE_DISPLAY}</a></p>
                <p>📧 mark@raintreems.com</p>
                <p>📍 Bryan, TX &nbsp;·&nbsp; Serving the Brazos Valley</p>
              </div>
            </div>
            <ScoreForm idPrefix="main" />
          </div>
        </div>
      </section>

      {/* ── 5. Proof ─────────────────────────────────────────────────────── */}
      <section id="work" className="py-20 bg-white scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">Sites I&apos;ve built. Open any of them.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((w) => <WorkCard key={w.url} w={w} />)}
          </div>
          <details className="mt-8 group">
            <summary className="cursor-pointer text-center list-none text-forest font-semibold hover:underline">See more sites ({more.map((m) => m.name).join(", ")})</summary>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {more.map((w) => <WorkCard key={w.url} w={w} />)}
            </div>
          </details>
        </div>
      </section>

      {/* ── 6. Client example ────────────────────────────────────────────── */}
      <section className="py-20 bg-off-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-forest text-xs font-bold uppercase tracking-[0.25em]">Client example</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mt-3">Helping a shop get found</h2>
          </div>
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-forest/10 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-forest text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Case Study</span>
              <span className="text-charcoal-light text-sm">Boga Rugs, San Francisco, CA</span>
            </div>
            <h3 className="text-lg font-bold text-charcoal mb-4">Oriental rug cleaning and retail</h3>
            <p className="text-charcoal-light leading-relaxed mb-4"><strong className="text-charcoal">Before:</strong> Loyal customers, but an incomplete Google profile, few reviews, and no ranking for the searches their ideal customers were making.</p>
            <p className="text-charcoal-light leading-relaxed"><strong className="text-charcoal">What I did:</strong> Completed the Google profile, built 10 neighborhood pages, wrote local search content, and set up a way to ask customers for reviews.</p>
            <p className="text-xs text-charcoal-light mt-5 italic">References provided upon request.</p>
          </div>
        </div>
      </section>

      {/* ── 7. How it works ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-charcoal text-center mb-10">How it works</h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Get your free score", "I check your profile and email you the score with the first fix."],
              ["Talk it over, if you want", "A free 20-minute checkup call."],
              ["Pick one thing", "You know the price before I start."],
              ["See it, then launch", "You look it over and we make changes before it goes live."],
            ].map(([title, text], i) => (
              <li key={title} className="bg-off-white rounded-2xl p-6 border border-forest/10">
                <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-forest text-white font-bold">{i + 1}</span>
                <h3 className="text-lg font-bold text-charcoal mt-4">{title}</h3>
                <p className="text-charcoal-light mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 8. About ─────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 bg-forest-dark text-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-brass-light text-xs font-bold uppercase tracking-[0.25em]">About</span>
            <h2 className="text-3xl font-bold mt-3">I live here. I answer the phone.</h2>
          </div>
          <div className="text-white/75 text-lg leading-relaxed space-y-4">
            <p>I&apos;m Mark Whitfill, and I live in Bryan. I spent a decade running Round Top Wifi, the wireless internet for the show grounds, so I&apos;ve worked alongside vendors, venues and small shops for a long time.</p>
            <p>Websites, search and AI confuse a lot of business owners. Clearing that up is what I enjoy, at a price a local business can say yes to.</p>
          </div>
          <p className="text-sm text-white/70 mt-8 pt-6 border-t border-white/10">
            <strong className="text-white/60">Mark Whitfill</strong> &nbsp;·&nbsp; Founder, Raintree Marketing Services &nbsp;·&nbsp; <a href="/about" className="underline">More about me</a> &nbsp;·&nbsp; mark@raintreems.com
          </p>
        </div>
      </section>

      {/* ── 9. Who I work with ───────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-charcoal-light text-xs font-bold uppercase tracking-[0.25em]">Who I Work With</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mt-3">Good fit for local, owner-run businesses</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Antique, gift and specialty shops", icon: "store" },
              { label: "Home services", icon: "wrench" },
              { label: "Boutique lodging and B&Bs", icon: "bed" },
              { label: "Restaurants", icon: "fork" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 bg-off-white border border-forest/8 rounded-xl px-5 py-4">
                <span className="text-brass-dark shrink-0"><Icon name={item.icon} size={26} /></span>
                <span className="font-medium text-charcoal text-sm">{item.label}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-charcoal-light mt-6">Something else? Call me at <a href={`tel:${PHONE_E164}`} className="text-forest underline">{PHONE_DISPLAY}</a>. If I&apos;m not the right fit, I&apos;ll say so.</p>
        </div>
        <div className="max-w-5xl mx-auto px-6 mt-10 grid grid-cols-3 gap-3">
          {[BRYAN_PHOTOS[0], BRYAN_PHOTOS[2], BRYAN_PHOTOS[1]].map((p) => (
            <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 1024px) 330px, 33vw" className="w-full aspect-[4/3] object-cover rounded-xl border border-forest/10" style={{ objectPosition: p.position }} />
          ))}
        </div>
      </section>

      {/* ── 10. Questions ────────────────────────────────────────────────── */}
      <section id="faq" className="py-20 bg-off-white scroll-mt-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-charcoal mb-8 text-center">Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="border border-forest/10 rounded-xl bg-white group">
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

      {/* ── 11. Closing ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-forest-dark text-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Find out what customers see</h2>
          <p className="text-white/80 text-lg mb-8">It&apos;s free, and you&apos;ll have your score within one business day.</p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4">
            <a href="#contact" className="bg-brass text-forest-dark px-8 py-4 rounded-md font-bold hover:bg-brass-light">Get my free score</a>
            <a href={`tel:${PHONE_E164}`} className="text-white underline underline-offset-4 decoration-brass-light/70 hover:decoration-white">Call {PHONE_DISPLAY}</a>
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

      </main>

      {/* ── 12. Footer ───────────────────────────────────────────────────── */}
      <footer className="bg-forest-dark text-white/70 py-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 text-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>Raintree Marketing Services &nbsp;·&nbsp; Bryan, TX &nbsp;·&nbsp; <a href={`tel:${PHONE_E164}`} className="hover:text-white">{PHONE_DISPLAY}</a> &nbsp;·&nbsp; <a href="mailto:mark@raintreems.com" className="hover:text-white">mark@raintreems.com</a></p>
            <p>&copy; {new Date().getFullYear()}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <a href="/blog" className="hover:text-white transition-colors">Blog</a>
            <a href={GOOGLE_PROFILE_URL} rel="noopener" className="hover:text-white transition-colors">Google reviews</a>
            <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms</a>
          </div>
          <p>Run an antique mall or sell at shows? See <a href="https://4raintree.com" className="underline hover:text-white">Raintree POS at 4raintree.com</a>.</p>
        </div>
      </footer>
    </>
  );
}
