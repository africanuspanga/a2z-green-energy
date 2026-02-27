import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Request a Quote or Partnership",
  description:
    "Contact A2Z Green Energy for biomass briquette pricing, industrial fuel supply plans, or partnership opportunities. Based in Moshi, Kilimanjaro, Tanzania. Call +255 716 574 730.",
  openGraph: {
    title: "Contact A2Z Green Energy - Get a Quote Today",
    description:
      "Reach out for biomass fuel pricing, supply contracts, or partnership inquiries. P.O. Box 7486, Moshi, Kilimanjaro.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
