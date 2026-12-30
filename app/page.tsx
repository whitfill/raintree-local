export default function HomePage() {
  return (
    <>
      {/* ── Structured Data ─────────────────────────────────────────────── */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Raintree Marketing Services",
        description: "Websites, SEO, AEO and AI help for small businesses in Bryan–College Station.",
        url: "https://www.raintreems.com",
        email: "mark@raintreems.com",
        areaServed: { "@type": "City", name: "Bryan–College Station" },
        founder: { "@type": "Person", name: "Mark Whitfill" },
      }) }} />

      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full bg-warm-white/95 backdrop-blur-sm z-50 border-b border-forest/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <span className="font-bold text-forest-dark text-lg tracking-tight leading-none">Raintree</span>
            <span className="hidden sm:inline text-charcoal-light text-sm font-normal tracking-wide">Marketing Services</span>
          </a>
          <div className="hidden md:flex items-center gap-1 text-sm">
            <a href="#services"  className="px-3 py-1.5 rounded-lg text-charcoal-light hover:text-forest hover:bg-forest/5 transition-colors font-medium">Services</a>
            <a href="#pricing"   className="px-3 py-1.5 rounded-lg text-charcoal-light hover:text-forest hover:bg-forest/5 transition-colors font-medium">Pricing</a>
            <a href="/blog"      className="px-3 py-1.5 rounded-lg text-charcoal-light hover:text-forest hover:bg-forest/5 transition-colors font-medium">Blog</a>
            <a href="#about"     className="px-3 py-1.5 rounded-lg text-charcoal-light hover:text-forest hover:bg-forest/5 transition-colors font-medium">About</a>
            <a href="#contact"   className="ml-2 bg-forest text-white px-4 py-2 rounded-lg font-semibold hover:bg-forest-dark transition-colors">Get Started</a>
          </div>
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-forest-dark text-white pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(ellipse at 15% 60%, #5BBCC4 0%, transparent 45%), radial-gradient(ellipse at 85% 30%, #82B840 0%, transparent 45%)"
        }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block text-rain text-xs font-bold uppercase tracking-[0.25em] mb-5">
            Bryan–College Station
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Websites and AI help for local businesses, in plain English.
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Get a website that works, show up when people ask Google or ChatGPT, and hand your most repetitive task to AI. Simple prices, no jargon.
          </p>
          <a href="#contact" className="inline-flex justify-center bg-rain text-forest-dark px-7 py-4 rounded-xl font-bold hover:bg-rain-light transition-colors shadow-lg">
            Get a free 20-minute checkup
          </a>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 bg-off-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">What I do</h2>
            <p className="text-charcoal-light mt-3 text-lg">Pick one. Start small.</p>
          </div>
          <div id="pricing" className="grid md:grid-cols-3 gap-5">
            {[
              { title: "A website that works", price: "$195", term: " to start, then $49/month", body: "A clean, fast site that looks right on a phone and tells people what you do.", items: ["Up to 5 pages", "Contact and map details", "Set up so Google can find it"] },
              { title: "Get found", price: "$295", body: "Show up when people ask Google or ChatGPT for a business like yours.", items: ["Google Business Profile tune-up", "SEO basics for your site", "AEO: answers AI tools can read"] },
              { title: "Put AI to work", price: "$295", body: "Pick the task that eats your week and I set up AI to help with it.", items: ["One task, such as inquiries or follow-ups", "Uses tools you can afford", "A short how-to for your team"] },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-7 border border-forest/10 flex flex-col">
                <h3 className="text-xl font-bold text-charcoal">{s.title}</h3>
                <p className="text-3xl font-bold text-forest mt-3">{s.price}<span className="text-sm font-normal text-charcoal-light">{s.term ?? " one time"}</span></p>
                <p className="text-charcoal-light mt-3 mb-4 leading-relaxed">{s.body}</p>
                <ul className="space-y-2 text-sm text-charcoal-light mb-6">
                  {s.items.map((i) => <li key={i} className="flex gap-2"><span className="text-leaf">✓</span>{i}</li>)}
                </ul>
                <a href="#contact" className="mt-auto block text-center border-2 border-forest text-forest py-2.5 rounded-xl font-bold text-sm hover:bg-forest hover:text-white transition-colors">Ask about this</a>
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

      {/* ── Who We Help ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-charcoal-light text-xs font-bold uppercase tracking-[0.25em]">Who We Work With</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mt-3">Built for Bryan–College Station businesses.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: "🏺", label: "Consignment & Antique Stores" },
              { icon: "🔧", label: "Home Services (HVAC, Plumbing)" },
              { icon: "🏡", label: "Boutique Lodging & B&Bs" },
              { icon: "💎", label: "Jewelry & Specialty Retail" },
              { icon: "🎨", label: "Art Galleries & Creative Studios" },
              { icon: "🛋️", label: "Home Décor & Gift Shops" },
              { icon: "🍽️", label: "Restaurants & Food Businesses" },
              { icon: "🏠", label: "Real Estate Professionals" },
              { icon: "⚖️", label: "Professional Services Firms" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between bg-off-white border border-forest/8 rounded-xl px-5 py-4 hover:border-forest/25 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium text-charcoal text-sm">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 bg-forest-dark text-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-rain text-xs font-bold uppercase tracking-[0.25em]">About</span>
            <h2 className="text-3xl font-bold mt-3">Built inside the community it serves.</h2>
          </div>
          <div className="text-white/75 text-lg leading-relaxed space-y-4">
            <p>I spent a decade running Round Top Wifi — the wireless internet infrastructure for the show grounds. That means I know this community from the inside: the vendors, the venues, the show rhythm, what these businesses actually need. I&apos;m not a marketing agency that found Round Top in a Google search.</p>
            <p>I live in Bryan. Websites, search and AI confuse a lot of business owners, and clearing that up is what I enjoy. Raintree Marketing Services does that work at a price a local business can say yes to.</p>
          </div>
          <p className="text-sm text-white/40 mt-8 pt-6 border-t border-white/10">
            <strong className="text-white/60">Mark Whitfill</strong> &nbsp;·&nbsp; Founder, Raintree Marketing Services &nbsp;·&nbsp; Central Texas &nbsp;·&nbsp; mark@raintreems.com
          </p>
        </div>
      </section>

      {/* ── Case Study ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-off-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-leaf text-xs font-bold uppercase tracking-[0.25em]">Real Results</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mt-3">From zero online presence to ranking and generating leads.</h2>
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
              ].map(i => <li key={i} className="flex items-start gap-2"><span className="text-leaf mt-0.5">✓</span>{i}</li>)}
            </ul>
            <div className="bg-forest/5 rounded-xl p-5">
              <p className="text-charcoal leading-relaxed text-sm">Within 30 days: fully optimized GBP, city-specific pages live, and a content calendar running. Rankings and lead generation improving month over month.</p>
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
            {[
              { q: "What happens in the free checkup?", a: "We spend 20 minutes looking at how your business shows up on Google and in AI answers, and I tell you the first thing I would fix. No obligation." },
              { q: "What is AEO?", a: "Answer engine optimization. It means setting up your information so tools like ChatGPT and Google's AI answers can understand your business and mention it." },
              { q: "Do I have to sign up for a monthly plan?", a: "Only for a website: $195 to start, then $49 a month for hosting and maintenance, month to month. Get found and Put AI to work are one-time prices." },
              { q: "What if my project is bigger than these?", a: "I will give you a fixed price in writing before any work starts." },
              { q: "Do you only work in Bryan and College Station?", a: "That is home, and where I focus. I am glad to talk with businesses elsewhere in Central Texas." },
            ].map((faq) => (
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
              <span className="text-rain text-xs font-bold uppercase tracking-[0.25em]">Get Started</span>
              <h2 className="text-3xl font-bold mt-3 mb-4">Tell me what you need.</h2>
              <p className="text-white/70 leading-relaxed mb-6">Tell me about your business and what is bugging you. I&apos;ll get back to you within one business day.</p>
              <div className="space-y-3 text-sm text-white/60">
                <p>📧 mark@raintreems.com</p>
                <p>📍 Bryan, TX &nbsp;·&nbsp; Serving the Brazos Valley</p>
              </div>
            </div>
            <form
              action="mailto:mark@raintreems.com"
              method="POST"
              encType="text/plain"
              className="bg-white/8 backdrop-blur-sm rounded-2xl p-6 space-y-4 border border-white/15"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">First Name</label>
                  <input type="text" name="first_name" required className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-rain" />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Last Name</label>
                  <input type="text" name="last_name" required className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-rain" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Business Name</label>
                <input type="text" name="business_name" required className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-rain" />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">I&apos;m interested in…</label>
                <select name="interest" required className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rain">
                  <option value="" className="text-charcoal">Select…</option>
                  <option value="Free 20-minute checkup" className="text-charcoal">Free 20-minute checkup</option>
                  <option value="Website ($195 + $49/month)" className="text-charcoal">Website ($195 + $49/month)</option>
                  <option value="Get found ($295)" className="text-charcoal">Get found ($295)</option>
                  <option value="Put AI to work ($295)" className="text-charcoal">Put AI to work ($295)</option>
                  <option value="Not sure" className="text-charcoal">Not sure</option>
                  </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Email</label>
                  <input type="email" name="email" required className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-rain" />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Phone (optional)</label>
                  <input type="tel" name="phone" className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-rain" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Website (optional)</label>
                <input type="url" name="website" placeholder="https://" className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-rain" />
              </div>
              <input type="hidden" name="_subject" value="Raintree Inquiry" />
              <button type="submit" className="w-full bg-rain text-forest-dark py-3.5 rounded-xl font-bold text-base hover:bg-rain-light transition-colors">
                Send Message &rarr;
              </button>
            </form>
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
      <footer className="bg-forest-dark text-white/40 py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white/70">Raintree</span>
            <span className="text-white/25">·</span>
            <span>Marketing Services</span>
            <span className="text-white/25">·</span>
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
