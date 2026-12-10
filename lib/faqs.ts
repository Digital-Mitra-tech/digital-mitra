export interface Faq {
  question: string
  answer: string
}

/** Core FAQs shown on the homepage and at the top of the /faq page. */
export const coreFaqs: Faq[] = [
  {
    question: "What services does Digital Mitra provide?",
    answer:
      "Digital Mitra provides website development, custom software development, business automation, WhatsApp AI solutions, digital marketing, SEO, branding and e-commerce development.",
  },
  {
    question: "Do you develop customised software?",
    answer:
      "Yes. We develop customised CRM, ERP, billing, inventory and business management systems based on your organisation's requirements.",
  },
  {
    question: "Do you provide WhatsApp AI automation?",
    answer:
      "Yes. We provide WhatsApp AI solutions that help businesses handle customer enquiries, automate responses and organise leads.",
  },
  {
    question: "Do you work with clinics and construction companies?",
    answer:
      "Yes. We work with businesses across different industries, including healthcare, real estate, retail, professional services and other SMEs.",
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer:
      "Yes. Depending on the selected project and agreement, we provide maintenance, technical assistance, updates and ongoing support.",
  },
  {
    question: "How can I get started?",
    answer:
      "Contact our team on WhatsApp or through the consultation form. Ask for a free business audit: we visit or call, understand your business and suggest only what you need.",
  },
]

/** The shorter set shown on the homepage. */
export const homeFaqs: Faq[] = coreFaqs.filter((faq) =>
  [
    "Do you provide WhatsApp AI automation?",
    "Do you work with clinics and construction companies?",
    "Do you provide ongoing maintenance?",
    "How can I get started?",
  ].includes(faq.question),
)

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}
