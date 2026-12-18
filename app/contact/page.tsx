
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

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact JohnPaul Ozoigbo and Manus Dei Solutions for data analytics, statistical analysis, research support, dashboard development, academic consulting and innovative data solutions.",
  keywords: [
    "Contact JohnPaul Ozoigbo",
    "Manus Dei Solutions",
    "Data Analytics Services",
    "Statistical Analysis",
    "Research Support",
    "Dashboard Development",
    "Academic Consulting",
    "Data Analyst Nigeria",
  ],
  openGraph: {
    title: "Contact | JohnPaul Ozoigbo",
    description:
      "Get in touch with JohnPaul Ozoigbo and Manus Dei Solutions for research, data analytics, statistical analysis and dashboard development.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | JohnPaul Ozoigbo",
    description:
      "Get in touch with JohnPaul Ozoigbo and Manus Dei Solutions for research, data analytics, statistical analysis and dashboard development.",
  },
};

export default async function ContactPage() {
  const contact = await getContactSettings();

  const whatsappNumber = contact.whatsapp.replace(/\D/g, "");
  const phoneNumber = contact.phone.replace(/[^\d+]/g, "");

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">

      {/* HEADER */}
      <div className="mb-14 text-center">
        <h1 className="text-4xl font-bold text-[#071A3D]">
          {contact.title}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600 whitespace-pre-line">
          {contact.subtitle}
        </p>
      </div>

      {/* CONTENT */}
      <div className="grid gap-10 lg:grid-cols-2">

        {/* CONTACT INFORMATION */}
        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

          <h2 className="mb-8 text-2xl font-semibold text-[#071A3D]">
            Contact Information
          </h2>

          <div className="space-y-7">

            {contact.email && (
              <Link
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 transition hover:text-blue-600"
              >
                <Mail size={23} className="shrink-0 text-[#071A3D]" />
                <span className="break-all">{contact.email}</span>
              </Link>
            )}

            {contact.phone && (
              <Link
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-4 transition hover:text-blue-600"
              >
                <Phone size={23} className="shrink-0 text-[#071A3D]" />
                <span>{contact.phone}</span>
              </Link>
            )}

            {contact.whatsapp && (
              <Link
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-green-600"
              >
                <FaWhatsapp size={25} className="shrink-0 text-[#25D366]" />
                <span>{contact.whatsapp}</span>
              </Link>
            )}

            {contact.linkedin && (
              <Link
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-[#0A66C2]"
              >
                <FaLinkedin size={24} className="shrink-0 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </Link>
            )}

            {contact.github && (
              <Link
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-gray-800"
              >
                <FaGithub size={24} className="shrink-0 text-[#171515]" />
                <span>GitHub</span>
              </Link>
            )}

            {contact.twitter && (
              <Link
                href={contact.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 transition hover:text-gray-800"
              >
                <FaXTwitter size={23} className="shrink-0 text-black" />
                <span>X (Twitter)</span>
              </Link>
            )}

            {contact.address && (
              <div className="flex items-start gap-4">
                <MapPin size={23} className="mt-1 shrink-0 text-[#071A3D]" />
                <span className="whitespace-pre-line">{contact.address}</span>
              </div>
            )}

            {contact.businessHours && (
              <div className="flex items-start gap-4">
                <Clock size={23} className="mt-1 shrink-0 text-[#071A3D]" />
                <span className="whitespace-pre-line">{contact.businessHours}</span>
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

            {contact.email && (
              <Link
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#071A3D] transition hover:bg-gray-100"
              >
                <Mail size={19} />
                {contact.emailButtonText}
              </Link>
            )}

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
