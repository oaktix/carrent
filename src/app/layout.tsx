import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Carrent — UK & Scotland Vehicle Rental Marketplace",
    template: "%s | Carrent",
  },
  description:
    "UK & Scotland-first vehicle rental marketplace and fleet management platform for private-hire and ride-hailing drivers.",
  keywords: [
    "private hire car rental Scotland",
    "PCO car hire Glasgow",
    "Uber vehicle rental Edinburgh",
    "managed fleet UK",
    "Carrent",
  ],
  authors: [{ name: "Carrent" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Carrent — UK & Scotland Vehicle Rental Marketplace",
    description:
      "Verified private-hire & ride-hailing vehicles across Glasgow, Edinburgh, Aberdeen & Dundee. Self-managed or managed fleet.",
    url: siteUrl,
    type: "website",
    locale: "en_GB",
    siteName: "Carrent",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Carrent — UK & Scotland Vehicle Rental Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carrent — UK & Scotland Vehicle Rental Marketplace",
    description:
      "Verified private-hire & ride-hailing vehicles across Glasgow, Edinburgh, Aberdeen & Dundee.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1034a6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Carrent" />
        <meta name="application-name" content="Carrent" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="min-h-full flex flex-col bg-bone text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
