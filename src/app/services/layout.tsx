import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services - Biomass Briquettes & Industrial Fuel Supply",
  description:
    "We supply biomass briquettes and industrial sawdust fuel for schools, hospitals, hotels, factories, and NGOs across Tanzania. Reliable delivery, bulk contracts, and consistent quality.",
  openGraph: {
    title: "Biomass Fuel Solutions - A2Z Green Energy Services",
    description:
      "Biomass briquettes, industrial boiler fuel, and supply partnerships for institutions and industries. High heat, low smoke, cost-effective clean energy.",
    images: [{ url: "/istockphoto-2254279080-612x612.jpg" }],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
