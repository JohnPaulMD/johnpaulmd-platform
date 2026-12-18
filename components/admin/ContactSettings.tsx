
"use client";

import { useEffect, useState } from "react";

import type {
  ContactSettings as ContactSettingsData,
} from "@/services/contact/getContactSettings";

import {
  getContactSettings,
} from "@/services/contact/getContactSettings";

import {
  saveContactSettings,
} from "@/services/contact/saveContactSettings";

const defaultValues: ContactSettingsData = {
  title: "",
  subtitle: "",
  email: "",
  phone: "",
  whatsapp: "",
  linkedin: "",
  github: "",
  twitter: "",
  address: "",
  businessHours: "",
  collaborationTitle: "",
  collaborationDescription: "",
  emailButtonText: "",
  whatsappButtonText: "",
};

export default function ContactSettings() {
  const [settings, setSettings] =
    useState<ContactSettingsData>(defaultValues);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getContactSettings();
        setSettings(data);
      } catch (error) {
        console.error("Failed to load contact settings:", error);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setSettings((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSave() {
    try {
      setSaving(true);

      await saveContactSettings(settings);

      alert("Contact settings saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to save contact settings.");
    } finally {
      setSaving(false);
    }
  }

  function Field({
    label,
    name,
    placeholder,
    type = "text",
    hint,
  }: {
    label: string;
    name: keyof ContactSettingsData;
    placeholder: string;
    type?: string;
    hint?: string;
  }) {
    return (
      <div>
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-semibold text-gray-800"
        >
          {label}
        </label>

        <input
          id={name}
          type={type}
          name={name}
          value={settings[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#071A3D] focus:ring-2 focus:ring-[#071A3D]/10"
        />

        {hint && (
          <p className="mt-1 text-xs text-gray-500">{hint}</p>
        )}
      </div>
    );
  }

  function TextAreaField({
    label,
    name,
    placeholder,
    rows = 3,
  }: {
    label: string;
    name: keyof ContactSettingsData;
    placeholder: string;
    rows?: number;
  }) {
    return (
      <div>
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-semibold text-gray-800"
        >
          {label}
        </label>

        <textarea
          id={name}
          name={name}
          rows={rows}
          value={settings[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#071A3D] focus:ring-2 focus:ring-[#071A3D]/10"
        />
      </div>
    );
  }

  if (loading) {
    return <div className="p-8">Loading contact settings...</div>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">

      <div>
        <h1 className="text-3xl font-bold text-[#071A3D]">
          Contact Page Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Manage the information, social links and content displayed on your
          public Contact page.
        </p>
      </div>

      {/* CONTACT INFORMATION */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Contact Information
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            These details appear in the Contact Information section.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="e.g. contact@manusdei.com.ng"
          />

          <Field
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="e.g. +234 801 234 5678"
          />

          <Field
            label="WhatsApp Number"
            name="whatsapp"
            type="tel"
            placeholder="e.g. +234 801 234 5678"
            hint="Enter the number with country code. Do not include spaces in the actual wa.me link."
          />

          <Field
            label="Business Hours"
            name="businessHours"
            placeholder="e.g. Monday – Friday, 9 AM – 5 PM"
          />
        </div>

        <TextAreaField
          label="Office Address"
          name="address"
          placeholder="Enter your business or office address"
          rows={3}
        />
      </section>

      {/* SOCIAL MEDIA */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Social Media Profiles
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Enter the full URL of each profile. Empty fields will not appear
            on the public page.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="LinkedIn Profile URL"
            name="linkedin"
            placeholder="https://www.linkedin.com/in/your-profile"
          />

          <Field
            label="GitHub Profile URL"
            name="github"
            placeholder="https://github.com/your-username"
          />

          <Field
            label="X (Twitter) Profile URL"
            name="twitter"
            placeholder="https://x.com/your-username"
          />
        </div>
      </section>

      {/* PAGE HEADER */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Contact Page Header
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Control the main heading and introductory text.
          </p>
        </div>

        <Field
          label="Main Page Title"
          name="title"
          placeholder="e.g. Contact Manus Dei Solutions"
        />

        <TextAreaField
          label="Page Subtitle"
          name="subtitle"
          placeholder="Write the introductory sentence displayed below the title"
          rows={2}
        />
      </section>

      {/* COLLABORATION CARD */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Collaboration Section
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage the dark collaboration card on the right side of the public
            Contact page.
          </p>
        </div>

        <Field
          label="Collaboration Heading"
          name="collaborationTitle"
          placeholder="e.g. Let's Work Together"
        />

        <TextAreaField
          label="Collaboration Description"
          name="collaborationDescription"
          placeholder="Write the description visitors will see..."
          rows={6}
        />
      </section>

      {/* BUTTON LABELS */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Contact Button Labels
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Customise the text displayed on the contact action buttons.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Email Button Text"
            name="emailButtonText"
            placeholder="e.g. Email Us"
          />

          <Field
            label="WhatsApp Button Text"
            name="whatsappButtonText"
            placeholder="e.g. Chat on WhatsApp"
          />
        </div>
      </section>

      {/* SAVE */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-xl bg-[#071A3D] px-8 py-3 font-semibold text-white transition hover:bg-[#0B2A5C] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Contact Settings"}
        </button>
      </div>
    </div>
  );
}
