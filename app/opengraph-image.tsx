import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Can customers find you? Websites, Google and AI help for Bryan–College Station businesses. Raintree Marketing Services.";

export default function Image() {
  return ogImage({ kicker: "Bryan–College Station", title: "Can customers find you?" });
}
