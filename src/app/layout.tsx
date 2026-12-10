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

export const metadata: Metadata = {
  title: "Carrent — Vehicle Rental Marketplace",
  description: "UK/Scotland-first vehicle rental marketplace and fleet management platform for private-hire and ride-hailing drivers.",
  keywords: ["vehicle rental", "car hire", "fleet management", "private hire", "ride hailing", "Scotland"],
  authors: [{ name: "Carrent" }],
  openGraph: {
    title: "Carrent — Vehicle Rental Marketplace",
    description: "UK/Scotland-first vehicle rental marketplace and fleet management platform.",
    type: "website",
    locale: "en_GB",
    siteName: "Carrent",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carrent — Vehicle Rental Marketplace",
    description: "UK/Scotland-first vehicle rental marketplace and fleet management platform.",
  },
};

export const viewport: Viewport = {
  themeColor: "#efe7da",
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
