/**
 * Single source of truth for Digital Mitra's contact details, positioning copy
 * and company information.
 *
 * Fields set to `null` are EDITABLE PLACEHOLDERS. Anything left as `null` is
 * not rendered on the website, so nothing unconfirmed gets published.
 * Fill a value in to publish it.
 */

export const siteConfig = {
  name: "Digital Mitra",
  positioning: "Your Technology & Digital Growth Partner",
  tagline: "Technology That Moves Your Business Forward.",
  url: "https://digitalmitra.co",

  phoneDisplay: "+91 79079 35902",
  phoneHref: "tel:+917907935902",
  whatsappNumber: "917907935902",

  workingHours: "Monday–Saturday, 11 AM–7 PM",
  workingHoursShort: "Mon–Sat, 11 AM–7 PM",
  /** schema.org openingHours format */
  openingHoursSchema: "Mo-Sa 11:00-19:00",

  /**
   * Company email shown on the site. The existing address is kept so that
   * current contact links keep working. Confirm that this inbox is active.
   */
  email: "hello@digitalmitra.com" as string | null,

  // ---- Placeholders: these stay unpublished until they are filled in ----
  /** e.g. "Building name, Street, Kochi, Kerala 682001" */
  officeAddress: "Kenton Towers, 5A, CV Raman Pillai Rd, DPI, Vazhuthacaud, Thiruvananthapuram, Keralam 695014" as string | null,
  /** Company story paragraph(s) for the About page */
  companyStory: null as string | null,
  founder: {
    name: null as string | null,
    designation: null as string | null,
    introduction: null as string | null,
    /** Path under /public, e.g. "/images/team/founder.jpg" */
    photo: null as string | null,
  },
  /** Genuine team photographs, e.g. [{ name: "…", role: "…", photo: "/images/team/x.jpg" }] */
  team: [] as { name: string; role: string; photo: string }[],
}

/** Contextual WhatsApp messages, so the team knows what the visitor was looking at. */
export const whatsappMessages = {
  general: "Hi Digital Mitra, I'd like to discuss a project for my business.",
  consultation: "Hi Digital Mitra, I'd like to book a free consultation for my business.",
  automationDemo:
    "Hi Digital Mitra, I'd like to request a personalised demo of the Business Automation System (website + WhatsApp automation + CRM).",
  customSoftware:
    "Hi Digital Mitra, I'd like to discuss custom software (CRM / ERP / billing / inventory) for my business.",
  website: "Hi Digital Mitra, I'd like to discuss a new website for my business.",
  whatsappAi: "Hi Digital Mitra, I'd like to know more about your WhatsApp AI automation solutions.",
  whatsappAiDemo: (plan?: string) =>
    plan
      ? `Hi Digital Mitra, I'd like a free demo of the ${plan} for my business.`
      : "Hi Digital Mitra, I'd like a free demo of your WhatsApp AI for my business.",
  businessAudit:
    "Hi Digital Mitra, I'd like a free business audit. Please help me choose the right package for my business.",
  marketing: "Hi Digital Mitra, I'd like to discuss digital marketing and SEO for my business.",
  branding: "Hi Digital Mitra, I'd like to discuss branding / personal branding.",
  portfolio: "Hi Digital Mitra, I saw your portfolio and would like to discuss a similar project.",
  industry: (industry: string) =>
    `Hi Digital Mitra, I run a business in ${industry} and I'd like to discuss a digital solution.`,
  service: (service: string) => `Hi Digital Mitra, I'm interested in your ${service} service.`,
  package: (pkg: string) =>
    `Hi Digital Mitra, I'm interested in the ${pkg.replace(/^the\s+/i, "")}. Could you share more details?`,
}

export function whatsappLink(message: string = whatsappMessages.general) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}
