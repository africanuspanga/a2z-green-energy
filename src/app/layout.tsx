import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "A2Z Green Energy - Sustainable Biomass & Clean Energy Solutions",
    template: "%s | A2Z Green Energy",
  },
  description:
    "A2Z Green Energy Company Limited produces biomass briquettes and supplies industrial biomass fuel for institutions and industries across Tanzania. Based in Kilimanjaro.",
  keywords: [
    "biomass briquettes",
    "biomass briquettes Tanzania",
    "clean energy Tanzania",
    "biomass fuel Kilimanjaro",
    "renewable energy Tanzania",
    "green energy Moshi",
    "sustainable fuel Africa",
    "sawdust fuel",
    "industrial boiler fuel",
    "charcoal alternative Tanzania",
    "eco-friendly fuel",
    "A2Z Green Energy",
  ],
  authors: [{ name: "A2Z Green Energy Company Limited" }],
  creator: "A2Z Green Energy Company Limited",
  publisher: "A2Z Green Energy Company Limited",
  metadataBase: new URL("https://a2zgreenenergy.co.tz"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "A2Z Green Energy",
    title: "A2Z Green Energy - Sustainable Biomass & Clean Energy Solutions",
    description:
      "Affordable biomass briquettes and industrial fuel for institutions and industries across Tanzania. Transforming waste into clean energy.",
    images: [
      {
        url: "/HERO IMAGE.jpg",
        width: 1200,
        height: 630,
        alt: "A2Z Green Energy - Biomass Energy Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A2Z Green Energy - Clean Energy Solutions",
    description:
      "Affordable biomass briquettes and industrial fuel for institutions across Tanzania.",
    images: ["/HERO IMAGE.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#16a34a" />
        <meta name="geo.region" content="TZ-03" />
        <meta name="geo.placename" content="Moshi, Kilimanjaro" />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
