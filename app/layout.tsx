import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pimapen Sineklik: Hemen İncele Farkı Gör",
  description:
    "Pimapen sineklik sistemlerinde premium kaliteyi keşfedin. Plise sineklik, jaluzi ve zip perde çözümleriyle evinizi koruyun. Hemen sipariş verin.",
  keywords:
    "pimapen sineklik, plise sineklik, plise perde, jaluzi perde, honeycomb perde, zip perde, sineklik firmaları, sineklik montaj",
  metadataBase: new URL("https://pimapensineklik.com.tr"),
  alternates: { canonical: "https://pimapensineklik.com.tr" },
  openGraph: {
    title: "Pimapen Sineklik: Hemen İncele Farkı Gör",
    description:
      "Pimapen sineklik sistemlerinde premium kaliteyi keşfedin. Plise sineklik, jaluzi ve zip perde çözümleriyle evinizi koruyun. Hemen sipariş verin.",
    url: "https://pimapensineklik.com.tr",
    siteName: "Pimapen Sineklik",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pimapen Sineklik: Hemen İncele Farkı Gör",
    description:
      "Pimapen sineklik sistemlerinde premium kaliteyi keşfedin. Plise sineklik, jaluzi ve zip perde çözümleriyle evinizi koruyun. Hemen sipariş verin.",
    site: "@pimapensineklik",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#83bd81" />
        <meta name="geo.region" content="TR" />
        <meta name="geo.placename" content="Gebze, Kocaeli" />
      </head>
      <body className="min-h-full flex flex-col bg-white">{children}</body>
    </html>
  );
}
