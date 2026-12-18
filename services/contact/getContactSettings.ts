
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface ContactSettings {
  title: string;
  subtitle: string;

  contactInfoTitle: string;
  email: string;
  phone: string;
  whatsapp: string;

  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  twitter: string;
  twitterLabel: string;

  address: string;
  addressLabel: string;
  businessHours: string;
  businessHoursLabel: string;

  collaborationTitle: string;
  collaborationDescription: string;

  emailButtonText: string;
  whatsappButtonText: string;
}

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  title: "Contact Manus Dei Solutions",
  subtitle: "Let's build something amazing together.",

  contactInfoTitle: "Contact Information",
  email: "",
  phone: "",
  whatsapp: "",

  linkedin: "",
  linkedinLabel: "LinkedIn",
  github: "",
  githubLabel: "GitHub",
  twitter: "",
  twitterLabel: "X (Twitter)",

  address: "",
  addressLabel: "Office Address",
  businessHours: "",
  businessHoursLabel: "Business Hours",

  collaborationTitle: "Let's Work Together",
  collaborationDescription:
    "Need help with research, statistical analysis, dashboard development, academic consulting, or innovative data solutions?\n\nManus Dei Solutions is ready to collaborate with students, researchers, professionals, institutions, and businesses.",

  emailButtonText: "Email Us",
  whatsappButtonText: "WhatsApp",
};

export async function getContactSettings(): Promise<ContactSettings> {
  try {
    const docRef = doc(db, "siteSettings", "contact");
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return DEFAULT_CONTACT_SETTINGS;
    }

    return {
      ...DEFAULT_CONTACT_SETTINGS,
      ...(docSnap.data() as Partial<ContactSettings>),
    };
  } catch (error) {
    console.error("Error fetching contact settings:", error);
    return DEFAULT_CONTACT_SETTINGS;
  }
}
