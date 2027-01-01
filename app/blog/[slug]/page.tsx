import SiteNav from "@/components/SiteNav";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { marked } from "marked";
import { cities } from "@/app/locations/data";
import { SITE_URL, BUSINESS_ID, PERSON_ID, personLd } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} | Raintree Marketing Services`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await marked.parse(post.content);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((x, y) => Number(y.category === post.category) - Number(x.category === post.category))
    .slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        mainEntityOfPage: url,
        url,
        articleSection: post.category,
        image: `${SITE_URL}/opengraph-image.png`,
        author: { "@id": PERSON_ID },
        publisher: { "@id": BUSINESS_ID },
      },
      personLd,
      { "@type": "ProfessionalService", "@id": BUSINESS_ID, name: "Raintree Marketing Services", url: SITE_URL },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />

      <main>

      <article className="max-w-3xl mx-auto px-6 pt-28 pb-16">
        <nav className="text-sm text-charcoal-light mb-6">
          <Link href="/blog" className="hover:text-forest">&larr; Back to Blog</Link>
        </nav>

        <header className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">{post.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mt-2 mb-3">{post.title}</h1>
          <p className="text-sm text-charcoal-light mb-1">By <a href="/about" rel="author" className="text-forest hover:underline">Mark Whitfill</a>, Raintree Marketing Services</p>
          <time dateTime={post.date} className="text-sm text-charcoal-light">
            {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </time>
        </header>

        <div
          className="prose prose-lg prose-gray max-w-none prose-headings:font-bold prose-headings:text-charcoal prose-a:text-forest prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <div className="mt-12 pt-8 border-t border-forest/10">
          <div className="bg-forest/5 rounded-xl p-6 text-center">
            <h3 className="font-bold text-charcoal mb-2">Want to know exactly where your business stands?</h3>
            <p className="text-charcoal-light text-sm mb-4">A free 20-minute checkup shows you the first thing to fix.</p>
            <Link href="/#contact" className="inline-block bg-forest text-white px-6 py-2.5 rounded-lg font-bold hover:bg-forest-light transition-colors text-sm">
              Get a Free Checkup &rarr;
            </Link>
          </div>
        </div>
      </article>

      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-xl font-bold text-charcoal mb-4">Keep reading</h2>
        <ul className="space-y-2 mb-8">
          {related.map((r) => (
            <li key={r.slug}><Link href={`/blog/${r.slug}`} className="text-forest hover:underline font-medium">{r.title}</Link></li>
          ))}
        </ul>
        <p className="text-sm text-charcoal-light">
          Local help:{" "}
          {cities.map((c, i) => (
            <span key={c.slug}>{i > 0 && " · "}<Link href={`/locations/${c.slug}`} className="text-forest hover:underline">{c.city}</Link></span>
          ))}
          {" · "}<Link href="/#services" className="text-forest hover:underline">Services and prices</Link>
        </p>
      </section>
      </main>
    </>
  );
}
