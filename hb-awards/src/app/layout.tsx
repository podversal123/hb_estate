import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// Set NEXT_PUBLIC_SITE_URL to the live domain when deploying (used for share-preview image URLs).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "HB Excellence Awards · Edition 1 · 28 Nov 2026 · Delhi NCR",
  description:
    "HB Estates presents the HB Excellence Awards, Edition 1 — a night honouring excellence across 50+ categories with celebrity guests, elite networking and premium entertainment. 28 November 2026, Delhi NCR.",
  openGraph: {
    title: "HB Excellence Awards · Edition 1",
    description: "28 November 2026 · Delhi NCR · Building Connections, Creating Opportunities.",
    type: "website",
    locale: "en_IN",
    siteName: "HB Excellence Awards",
  },
  twitter: { card: "summary_large_image", title: "HB Excellence Awards · Edition 1", description: "28 November 2026 · Delhi NCR" },
  keywords: ["HB Excellence Awards", "HB Estates", "awards ceremony Delhi NCR", "business awards 2026", "Edition 1"],
};

export const viewport: Viewport = {
  themeColor: "#060507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
