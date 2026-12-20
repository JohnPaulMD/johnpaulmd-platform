
import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

import ResearchGrid from "@/components/research/ResearchGrid";

export const metadata: Metadata = {
  title: "Biomedical & Health Sciences Research",

  description:
    "Explore biomedical research, medical research, public health studies and health sciences research projects by JohnPaul Ozoigbo. Discover published and ongoing academic research.",

  alternates: {
    canonical: "/research",
  },

  keywords: [
    "JohnPaul Ozoigbo Research",
    "Biomedical Research",
    "Medical Research",
    "Health Sciences Research",
    "Public Health Research",
    "Academic Research Nigeria",
    "Research Projects Nigeria",
    "Human Anatomy Research",
    "Clinical Research",
    "Biomedical Sciences",
    "Health Research",
    "Manus Dei Solutions",
  ],

  openGraph: {
    title: "Biomedical & Health Sciences Research | JohnPaul Ozoigbo",

    description:
      "Explore biomedical, medical, public health and health sciences research projects by JohnPaul Ozoigbo.",

    url: "/research",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Biomedical & Health Sciences Research | JohnPaul Ozoigbo",

    description:
      "Explore biomedical, medical, public health and health sciences research projects by JohnPaul Ozoigbo.",
  },
};

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#071A3D] text-white">
      <section className="px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              eyebrow="Research"
              title="Research Library"
              description="Browse published and ongoing research projects in health sciences, public health and biomedical research."
            />
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <ResearchGrid />
          </div>
        </Container>
      </section>
    </main>
  );
}
