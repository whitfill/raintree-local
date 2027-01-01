import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "About Mark Whitfill, Raintree Marketing Services";

export default function Image() {
  return ogImage({ kicker: "About", title: "Mark Whitfill: websites, search and AI help from Bryan, Texas" });
}
