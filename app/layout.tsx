import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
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
  title: "Can Customers Find You? Bryan–College Station Websites, Google & AI Help",
  description:
    "Website old or missing? Can't be found on Google or ChatGPT? Buried in repetitive work? Simple fixes for Bryan–College Station businesses, priced up front. Free 20-minute checkup.",
  alternates: {
    canonical: "https://www.raintreems.com",
  },
  openGraph: {
    title: "Can customers find you? | Raintree Marketing Services",
    description:
      "Website old or missing? Not showing up on Google or ChatGPT? Buried in repetitive work? Simple fixes for local businesses, priced up front. Free 20-minute checkup.",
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
      </body>
    </html>
  );
}
