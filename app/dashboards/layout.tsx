
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Analytics Dashboards & Data Visualization",

  description:
    "Explore interactive data analytics dashboards, Power BI projects, business intelligence solutions and data visualization projects by JohnPaul Ozoigbo through Manus Dei Solutions.",

  alternates: {
    canonical: "/dashboards",
  },

  keywords: [
    "JohnPaul Ozoigbo",
    "Manus Dei Solutions",
    "Data Analytics Dashboards",
    "Interactive Dashboards",
    "Data Visualization",
    "Business Intelligence",
    "Power BI Dashboards",
    "Data Analysis Projects",
    "Dashboard Development",
    "Data Analytics Nigeria",
    "Business Data Analytics",
    "Data Reporting",
    "Data-Driven Insights",
  ],

  openGraph: {
    title: "Data Analytics Dashboards | JohnPaul Ozoigbo",

    description:
      "Explore interactive data analytics dashboards, Power BI projects, business intelligence and data visualization projects by JohnPaul Ozoigbo.",

    url: "/dashboards",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Data Analytics Dashboards | JohnPaul Ozoigbo",

    description:
      "Explore interactive data analytics dashboards, business intelligence and data visualization projects by JohnPaul Ozoigbo.",
  },
};

export default function DashboardsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
