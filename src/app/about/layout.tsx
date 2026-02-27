import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Powering Tanzania Sustainably",
  description:
    "A2Z Green Energy is a Kilimanjaro-based renewable energy company producing biomass briquettes and industrial fuel. Founded September 2024, we transform sawdust and agricultural residues into clean energy.",
  openGraph: {
    title: "About A2Z Green Energy - Powering Tanzania Sustainably",
    description:
      "Learn about our mission to deliver affordable, eco-friendly biomass energy solutions for institutions and industries across Tanzania.",
    images: [{ url: "/african-american-technician-checks-maintenance-solar-panels-group-three-black-engineers-meeting-solar-station.jpg" }],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
