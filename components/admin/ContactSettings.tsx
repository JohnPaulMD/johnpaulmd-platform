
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
  contactInfoTitle: "",
  email: "",
  phone: "",
  whatsapp: "",
  linkedin: "",
  linkedinLabel: "",
  github: "",
  githubLabel: "",
  twitter: "",
  twitterLabel: "",
  address: "",
  addressLabel: "",
  businessHours: "",
  businessHoursLabel: "",
  collaborationTitle: "",
  collaborationDescription: "",
  emailButtonText: "",
  whatsappButtonText: "",
};

type FieldProps = {
  label: string;
  name: keyof ContactSettingsData;
  placeholder: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  type?: string;
  hint?: string;
};

function Field({
  label,
  name,
  placeholder,
  value,
  onChange,
  type = "text",
  hint,
}: FieldProps) {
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
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#071A3D] focus:ring-2 focus:ring-[#071A3D]/10"
      />

      {hint && (
        <p className="mt-1 text-xs text-gray-500">
          {hint}
        </p>
      )}
    </div>
  );
}

type TextAreaFieldProps = {
  label: string;
  name: keyof ContactSettingsData;
  placeholder: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
  rows?: number;
};

function TextAreaField({
  label,
  name,
  placeholder,
  value,
  onChange,
  rows = 3,
}: TextAreaFieldProps) {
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
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#071A3D] focus:ring-2 focus:ring-[#071A3D]/10"
      />
    </div>
  );
}

export default function ContactSettings() {
  const [settings, setSettings] =
    useState<ContactSettingsData>(defaultValues);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getContactSettings();

        setSettings({
          ...defaultValues,
          ...data,
        });
      } catch (error) {
        console.error(
          "Failed to load contact settings:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSave() {
    try {
      setSaving(true);

      const safeSettings: ContactSettingsData = {
        ...defaultValues,
        ...settings,
      };

      await saveContactSettings(safeSettings);

      setSettings(safeSettings);

      alert("Contact settings saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to save contact settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        Loading contact settings...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">

      {/* PAGE TITLE */}
      <div>
        <h1 className="text-3xl font-bold text-[#071A3D]">
          Contact Page Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Manage all information, labels, social links and content
          displayed on your public Contact page.
        </p>
      </div>

      {/* CONTACT INFORMATION */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Contact Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage the contact details and their public display labels.
          </p>
        </div>

        <Field
          label="Contact Section Heading"
          name="contactInfoTitle"
          placeholder="e.g. Contact Information"
          value={settings.contactInfoTitle}
          onChange={handleChange}
        />

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="e.g. contact@manusdei.com.ng"
            value={settings.email}
            onChange={handleChange}
          />

          <Field
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="e.g. 08143192153"
            hint="Nigerian local format is accepted. You can also use +234."
            value={settings.phone}
            onChange={handleChange}
          />

          <Field
            label="WhatsApp Number"
            name="whatsapp"
            type="tel"
            placeholder="e.g. 08143192153"
            hint="Enter your Nigerian number. International formatting is handled automatically."
            value={settings.whatsapp}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Address Display Label"
            name="addressLabel"
            placeholder="e.g. Office Address"
            value={settings.addressLabel}
            onChange={handleChange}
          />

          <Field
            label="Business Hours Display Label"
            name="businessHoursLabel"
            placeholder="e.g. Business Hours"
            value={settings.businessHoursLabel}
            onChange={handleChange}
          />
        </div>

        <TextAreaField
          label="Office Address"
          name="address"
          placeholder="Enter your business or office address"
          rows={3}
          value={settings.address}
          onChange={handleChange}
        />

        <TextAreaField
          label="Business Hours"
          name="businessHours"
          placeholder="e.g. Monday – Friday, 9 AM – 5 PM"
          rows={2}
          value={settings.businessHours}
          onChange={handleChange}
        />
      </section>

      {/* SOCIAL MEDIA */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Social Media Profiles
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Configure profile URLs and the labels visitors see.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="LinkedIn Profile URL"
            name="linkedin"
            placeholder="https://www.linkedin.com/in/your-profile"
            value={settings.linkedin}
            onChange={handleChange}
          />

          <Field
            label="LinkedIn Display Label"
            name="linkedinLabel"
            placeholder="e.g. LinkedIn"
            value={settings.linkedinLabel}
            onChange={handleChange}
          />

          <Field
            label="GitHub Profile URL"
            name="github"
            placeholder="https://github.com/your-username"
            value={settings.github}
            onChange={handleChange}
          />

          <Field
            label="GitHub Display Label"
            name="githubLabel"
            placeholder="e.g. GitHub"
            value={settings.githubLabel}
            onChange={handleChange}
          />

          <Field
            label="X Profile URL"
            name="twitter"
            placeholder="https://x.com/your-username"
            value={settings.twitter}
            onChange={handleChange}
          />

          <Field
            label="X Display Label"
            name="twitterLabel"
            placeholder="e.g. X (Twitter)"
            value={settings.twitterLabel}
            onChange={handleChange}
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
          value={settings.title}
          onChange={handleChange}
        />

        <TextAreaField
          label="Page Subtitle"
          name="subtitle"
          placeholder="Write the introductory sentence"
          rows={2}
          value={settings.subtitle}
          onChange={handleChange}
        />
      </section>

      {/* COLLABORATION CARD */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Collaboration Section
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage the dark collaboration card on the public Contact page.
          </p>
        </div>

        <Field
          label="Collaboration Heading"
          name="collaborationTitle"
          placeholder="e.g. Let's Work Together"
          value={settings.collaborationTitle}
          onChange={handleChange}
        />

        <TextAreaField
          label="Collaboration Description"
          name="collaborationDescription"
          placeholder="Write the description visitors will see..."
          rows={6}
          value={settings.collaborationDescription}
          onChange={handleChange}
        />
      </section>

      {/* BUTTON LABELS */}
      <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-[#071A3D]">
            Contact Button Labels
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Customise the text displayed on contact action buttons.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Email Button Text"
            name="emailButtonText"
            placeholder="e.g. Email Us"
            value={settings.emailButtonText}
            onChange={handleChange}
          />

          <Field
            label="WhatsApp Button Text"
            name="whatsappButtonText"
            placeholder="e.g. Chat on WhatsApp"
            value={settings.whatsappButtonText}
            onChange={handleChange}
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
