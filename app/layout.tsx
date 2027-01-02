import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.raintreems.com"),
  title: "Bryan–College Station Websites, Google & AI Help | Raintree",
  description:
    "Can customers find you? Get a free Google Business Profile score from a local in Bryan, TX. Websites from $195, Google tune-ups $295. Prices up front.",
  alternates: {
    canonical: "https://www.raintreems.com",
  },
  openGraph: {
    title: "Can customers find you? | Raintree Marketing Services",
    description:
      "Website old or missing? Not showing up on Google or ChatGPT? Buried in repetitive work? Simple fixes for local businesses, priced up front. Free Google Profile Score.",
    url: "https://www.raintreems.com",
    type: "website",
    siteName: "Raintree Marketing Services",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans text-charcoal bg-warm-white antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
