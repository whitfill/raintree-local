import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Raintree Marketing Services blog";

export default function Image() {
  return ogImage({ kicker: "Blog", title: "Local SEO, Google Business Profile and AI guides for small business" });
}
