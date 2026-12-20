
import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

import InnovationGrid from "@/components/innovation/InnovationGrid";

export const metadata: Metadata = {
  title: "Technology & Digital Innovation Projects",

  description:
    "Explore technology projects, digital innovation, software solutions, data-driven applications and research-driven innovations by JohnPaul Ozoigbo through Manus Dei Solutions.",

  alternates: {
    canonical: "/innovation",
  },

  keywords: [
    "JohnPaul Ozoigbo",
    "Manus Dei Solutions",
    "Innovation Projects",
    "Technology Projects",
    "Digital Innovation",
    "Software Solutions",
    "Technology Solutions Nigeria",
    "Data Innovation",
    "Research Innovation",
    "Digital Solutions",
    "Technology and Research",
    "Innovative Software Projects",
  ],

  openGraph: {
    title: "Technology & Digital Innovation | JohnPaul Ozoigbo",

    description:
      "Explore technology, software, data and research-driven innovation projects by JohnPaul Ozoigbo.",

    url: "/innovation",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Technology & Digital Innovation | JohnPaul Ozoigbo",

    description:
      "Explore technology, software, data and research-driven innovation projects by JohnPaul Ozoigbo.",
  },
};

export default function InnovationPage() {
  return (
    <main className="min-h-screen bg-[#071A3D] text-white">
      <section className="px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              eyebrow="Innovation Lab"
              title="Ideas Built Into Solutions"
              description="Explore technology, research and experimental projects designed to solve practical problems through data, software and innovation."
            />
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <InnovationGrid />
          </div>
        </Container>
      </section>
    </main>
  );
}
