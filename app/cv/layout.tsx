
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional CV",

  description:
    "View the professional curriculum vitae of JohnPaul Ozoigbo, featuring education, data analytics skills, biomedical research, academic experience, technical expertise and professional development.",

  alternates: {
    canonical: "/cv",
  },

  keywords: [
    "JohnPaul Ozoigbo CV",
    "JohnPaul Ozoigbo Curriculum Vitae",
    "JohnPaul Ozoigbo Resume",
    "Data Analyst CV Nigeria",
    "Data Analytics Professional",
    "Biomedical Researcher",
    "Medical Researcher",
    "Academic Research",
    "Health Sciences Research",
    "Dental Student",
    "Technical Skills",
    "Manus Dei Solutions",
  ],

  openGraph: {
    title: "Professional CV | JohnPaul Ozoigbo",

    description:
      "Explore the professional CV of JohnPaul Ozoigbo, including education, data analytics, biomedical research, academic experience and technical expertise.",

    url: "/cv",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Professional CV | JohnPaul Ozoigbo",

    description:
      "View the professional CV of JohnPaul Ozoigbo, featuring education, research, data analytics and technical expertise.",
  },
};

export default function CVLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
