import { ogImage, OG_SIZE } from "@/lib/og";
import { getService, services } from "@/lib/services";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Raintree Marketing Services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return ogImage({ kicker: "Service", title: s ? `${s.name}: ${s.priceLabel}` : "Raintree Marketing Services" });
}
