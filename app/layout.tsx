
import type { Metadata } from "next";

import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import "./globals.css";

import SiteShell from "@/components/layout/SiteShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Official production domain
const siteUrl = "https://manusdei.com.ng";

// Structured data for search engines
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "JohnPaul Ozoigbo",
      url: siteUrl,
      jobTitle: [
        "Data Analyst",
        "Researcher",
        "Dental Student",
      ],
      description:
        "JohnPaul Ozoigbo is a data analyst, dental student and researcher working across data analytics, biomedical research, health sciences and digital innovation.",
      knowsAbout: [
        "Data Analytics",
        "Data Visualization",
        "Biomedical Research",
        "Health Sciences Research",
        "Human Anatomy",
        "Dental Sciences",
        "Statistical Analysis",
        "Digital Innovation",
      ],
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Manus Dei Solutions",
      url: siteUrl,
      description:
        "Manus Dei Solutions provides data analytics, research support, dashboard development and digital innovation services.",
      founder: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "JohnPaul Ozoigbo | Manus Dei Solutions",
      description:
        "The official professional portfolio of JohnPaul Ozoigbo, featuring data analytics, biomedical research, innovation projects and professional services.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      author: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-NG",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "JohnPaul Ozoigbo | Data Analyst, Dental Student & Researcher",

    template:
      "%s | JohnPaul Ozoigbo",
  },

  description:
    "Official portfolio of JohnPaul Ozoigbo, a data analyst, dental student, researcher and founder of Manus Dei Solutions. Explore research, data analytics dashboards, innovation projects and professional work.",

  applicationName:
    "JohnPaul Ozoigbo",

  authors: [
    {
      name: "JohnPaul Ozoigbo",
    },
  ],

  creator: "JohnPaul Ozoigbo",

  publisher: "JohnPaul Ozoigbo",

  keywords: [
    "JohnPaul Ozoigbo",
    "JohnPaul Ozoigbo Data Analyst",
    "JohnPaul Ozoigbo Researcher",
    "JohnPaul Ozoigbo Dental Student",
    "Manus Dei Solutions",
    "Data Analyst Nigeria",
    "Data Analytics",
    "Data Visualization",
    "Medical Research",
    "Biomedical Research",
    "Dental Research",
    "Researcher Nigeria",
  ],

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",

    url: siteUrl,

    siteName: "JohnPaul Ozoigbo",

    title:
      "JohnPaul Ozoigbo | Data Analyst, Dental Student & Researcher",

    description:
      "Explore the professional portfolio, research, data analytics dashboards and innovation projects of JohnPaul Ozoigbo.",

    locale: "en_NG",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "JohnPaul Ozoigbo | Data Analyst, Dental Student & Researcher",

    description:
      "Explore research, data analytics dashboards, innovation projects and professional work by JohnPaul Ozoigbo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#071A3D] text-white">

        {/* STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <SiteShell>
          {children}
        </SiteShell>

      </body>
    </html>
  );
}
