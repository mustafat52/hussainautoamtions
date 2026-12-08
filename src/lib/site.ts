export const SITE = {
  name: "Hussaini Automations",
  tagline: "automate. simplify. grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hussainiautomations.com",
  description:
    "Hussaini Automations engineers custom business systems — inventory, operations, MIS and internal tools — that bring your operations, data and workflows into one unified system.",
  email: "hello@hussainiautomations.com",
  whatsappNumber: "919550253852",
  instagramHandle: "hussaini.automations",
  founder: {
    name: "Mustafa Taj",
    role: "Founder",
    /** Add a LinkedIn / personal profile URL here to link the founder attribution in the footer. */
    url: "",
  },
} as const;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const instagramUrl = `https://instagram.com/${SITE.instagramHandle}`;
