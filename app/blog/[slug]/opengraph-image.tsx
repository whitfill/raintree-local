import { ogImage, OG_SIZE } from "@/lib/og";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Raintree Marketing Services blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  return ogImage({ kicker: p?.category || "Blog", title: p?.title ?? "Raintree Marketing Services" });
}
