/**
 * WhatsApp AI plans, as published in the Digital Mitra "WhatsApp AI Plans" sheet.
 * Rendered by components/whatsapp-ai-plans.tsx on /packages and on the
 * AI & Business Automation service page.
 */

export interface WhatsAppAiPlan {
  level: number
  name: string
  tagline: string
  /** Small word before the price, e.g. "from" */
  pricePrefix?: string
  price: string
  /** Text after the price, e.g. "/month" or "setup" */
  priceSuffix?: string
  priceNote: string
  recommended?: boolean
  whatYouGet: string[]
  whyTakeIt: string[]
  goodToKnow: string[]
  footnote?: string
}

export const whatsappAiIntro =
  "Most customers message on WhatsApp first. If no one replies quickly, they often ask someone else. An AI assistant replies instantly, any time of day, in Malayalam and English, so your business is always ready to answer."

export const whatsappAiPlans: WhatsAppAiPlan[] = [
  {
    level: 1,
    name: "WhatsApp AI Agent",
    tagline: "For small shops and new businesses that want quick, simple auto-replies.",
    price: "₹4,999",
    priceNote: "One-time · No monthly fee from us",
    whatYouGet: [
      "AI set up on your WhatsApp Business",
      "Trained on your products, services & prices",
      "Your goals and reply style added",
      "Catalogue setup help",
      "Understands local language & voice messages",
      "Guidance on handling enquiries",
    ],
    whyTakeIt: ["Lowest cost way to reply 24/7", "Keep using your WhatsApp app as usual"],
    goodToKnow: ["Basic answers only", "No lead tracking or monthly updates"],
    footnote:
      "Uses Meta's own Business AI. Meta may start charging for this AI in future; any such charge is from Meta, not from Digital Mitra.",
  },
  {
    level: 2,
    name: "Advanced WhatsApp AI",
    tagline: "For busy businesses getting regular enquiries every day.",
    price: "₹3,999",
    priceSuffix: "/month",
    priceNote: "+ ₹4,999 one-time setup",
    recommended: true,
    whatYouGet: [
      "Everything in Level 1",
      "Smarter AI with natural, human-like replies",
      "Replies to text and voice notes",
      "Up to ~500 customer chats a month",
      "Every lead saved to a Google Sheet",
      "Monthly check-up & improvements",
    ],
    whyTakeIt: ["Feels like a real staff member", "Know who enquired and what they asked", "Gets better every month"],
    goodToKnow: [
      "Runs on the official WhatsApp API, so it may need a separate number",
      "WhatsApp message charges billed at actuals",
    ],
  },
  {
    level: 3,
    name: "WhatsApp AI + CRM",
    tagline: "For growing businesses with a team that follows up on leads.",
    pricePrefix: "from",
    price: "₹14,999",
    priceSuffix: "setup",
    priceNote: "+ ₹6,999/month",
    whatYouGet: [
      "Everything in Level 2",
      "Every enquiry goes straight into your CRM",
      "Full customer history in one place",
      "Follow-up reminders for your staff",
      "Lead status: new, contacted, won",
      "Staff training",
    ],
    whyTakeIt: ["No lead is forgotten", "See which enquiries become sales", "Your team works from one system"],
    goodToKnow: ["Higher investment", "Staff must use the CRM daily to see results"],
  },
]

/** true = included, false = not included, string = shown as text */
export const whatsappAiComparison: { feature: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { feature: "24/7 auto-replies", values: [true, true, true] },
  { feature: "Malayalam, English & voice messages", values: [true, true, true] },
  { feature: "Natural, human-like conversations", values: ["Basic", true, true] },
  { feature: "Leads saved automatically", values: [false, "Google Sheet", "Full CRM"] },
  { feature: "Follow-up reminders & lead tracking", values: [false, false, true] },
  { feature: "Monthly improvements by our team", values: [false, true, true] },
]

export const whatsappAiInvestment: [string, string, string] = [
  "₹4,999 once",
  "₹4,999 + ₹3,999/mo",
  "₹14,999 + ₹6,999/mo",
]

export const whatsappAiNotes = [
  "WhatsApp (Meta) message charges are separate and billed at actual cost",
  "Fair-use limits apply on monthly plans",
  "GST extra",
  "AI voice calling available as an add-on: ask us",
]
