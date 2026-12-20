
import type { Metadata } from "next";
import Link from "next/link";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import {
  FaLinkedin,
  FaGithub,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

import {
  getContactSettings,
} from "@/services/contact/getContactSettings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact | JohnPaul Ozoigbo & Manus Dei Solutions",

  description:
    "Contact JohnPaul Ozoigbo and Manus Dei Solutions for data analytics services, statistical analysis, biomedical research support, Power BI dashboards, academic collaboration and digital innovation solutions.",

  alternates: {
    canonical: "/contact",
  },

  keywords: [
    "Contact JohnPaul Ozoigbo",
    "Manus Dei Solutions Contact",
    "Hire Data Analyst Nigeria",
    "Data Analytics Services Nigeria",
    "Statistical Analysis Services",
    "Biomedical Research Support",
    "Research Collaboration",
    "Power BI Dashboard Development",
    "Academic Research Support",
    "Data Visualization Services",
    "Professional Enquiries",
  ],

  openGraph: {
    title: "Contact JohnPaul Ozoigbo | Manus Dei Solutions",

    description:
      "Get in touch for data analytics, statistical analysis, research collaboration, dashboard development and professional services.",

    url: "/contact",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Contact JohnPaul Ozoigbo | Manus Dei Solutions",

    description:
      "Get in touch for data analytics, statistical analysis, research collaboration and dashboard development.",
  },
};

// Converts Nigerian numbers into international format.
// Accepts 08143192153, 2348143192153, +2348143192153.
function getInternationalNumber(value: string): string {
  const digits = value.replace(/\D/g, "");

  if (!digits) return "";

  if (digits.startsWith("234")) {
    return digits;
  }

  if (digits.startsWith("0")) {
    return `234${digits.slice(1)}`;
  }

  return digits;
}

export default async function ContactPage() {
  const contact = await getContactSettings();

  const whatsappNumber = getInternationalNumber(
    contact.whatsapp
  );

  const phoneNumber = getInternationalNumber(
    contact.phone
  );

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">

      {/* PAGE HEADER */}
      <div className="mb-14 text-center">
        <h1 className="text-4xl font-bold text-[#071A3D]">
          {contact.title}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl whitespace-pre-line text-lg text-gray-600">
          {contact.subtitle}
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid gap-10 lg:grid-cols-2">

        {/* CONTACT INFORMATION */}
        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

          <h2 className="mb-8 text-2xl font-semibold text-[#071A3D]">
            {contact.contactInfoTitle}
          </h2>

          <div className="space-y-7">

            {/* EMAIL */}
            {contact.email && (
              <Link
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 transition hover:text-blue-600"
              >
                <Mail
                  size={23}
                  className="shrink-0 text-[#071A3D]"
                />
                <span className="break-all">
                  {contact.email}
                </span>
              </Link>
            )}

            {/* PHONE */}
            {contact.phone && (
              <Link
                href={`tel:+${phoneNumber}`}
                className="flex items-center gap-4 transition hover:text-blue-600"
              >
                <Phone
                  size={23}
                  className="shrink-0 text-[#071A3D]"
                />
                <span>{contact.phone}</span>
              </Link>
            )}

            {/* WHATSAPP */}
            {contact.whatsapp && (
              <Link
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-green-600"
              >
                <FaWhatsapp
                  size={25}
                  className="shrink-0 text-[#25D366]"
                />
                <span>{contact.whatsapp}</span>
              </Link>
            )}

            {/* LINKEDIN */}
            {contact.linkedin && (
              <Link
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-[#0A66C2]"
              >
                <FaLinkedin
                  size={24}
                  className="shrink-0 text-[#0A66C2]"
                />
                <span>{contact.linkedinLabel}</span>
              </Link>
            )}

            {/* GITHUB */}
            {contact.github && (
              <Link
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-gray-800"
              >
                <FaGithub
                  size={24}
                  className="shrink-0 text-[#171515]"
                />
                <span>{contact.githubLabel}</span>
              </Link>
            )}

            {/* X / TWITTER */}
            {contact.twitter && (
              <Link
                href={contact.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-gray-800"
              >
                <FaXTwitter
                  size={23}
                  className="shrink-0 text-black"
                />
                <span>{contact.twitterLabel}</span>
              </Link>
            )}

            {/* ADDRESS */}
            {contact.address && (
              <div className="flex items-start gap-4">
                <MapPin
                  size={23}
                  className="mt-1 shrink-0 text-[#071A3D]"
                />

                <div>
                  <p className="font-semibold">
                    {contact.addressLabel}
                  </p>

                  <p className="whitespace-pre-line">
                    {contact.address}
                  </p>
                </div>
              </div>
            )}

            {/* BUSINESS HOURS */}
            {contact.businessHours && (
              <div className="flex items-start gap-4">
                <Clock
                  size={23}
                  className="mt-1 shrink-0 text-[#071A3D]"
                />

                <div>
                  <p className="font-semibold">
                    {contact.businessHoursLabel}
                  </p>

                  <p className="whitespace-pre-line">
                    {contact.businessHours}
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* COLLABORATION CARD */}
        <div className="rounded-3xl bg-[#071A3D] p-10 text-white shadow-lg">

          <h2 className="text-3xl font-bold">
            {contact.collaborationTitle}
          </h2>

          <p className="mt-6 whitespace-pre-line leading-8 text-white/85">
            {contact.collaborationDescription}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            {/* EMAIL BUTTON */}
            {contact.email && (
              <Link
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#071A3D] transition hover:bg-gray-100"
              >
                <Mail size={19} />
                {contact.emailButtonText}
              </Link>
            )}

            {/* WHATSAPP BUTTON */}
            {contact.whatsapp && (
              <Link
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-[#071A3D]"
              >
                <FaWhatsapp size={21} />
                {contact.whatsappButtonText}
              </Link>
            )}

          </div>
        </div>

      </div>
    </main>
  );
}
