import { ogImage, OG_SIZE } from "@/lib/og";
import { cities, getCityBySlug } from "../data";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Raintree Marketing Services";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = getCityBySlug(city);
  return ogImage({ kicker: `${c?.city ?? "Central Texas"}, ${c?.state ?? "TX"}`, title: c ? `Can customers find you? Websites, Google and AI help in ${c.city}` : "Raintree Marketing Services" });
}
