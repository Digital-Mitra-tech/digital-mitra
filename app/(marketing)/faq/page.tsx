import type { Metadata } from "next"
import { ogImages } from "@/lib/seo"
import { FaqPageClient } from "@/components/pages/faq-page-client"
import { coreFaqs, faqJsonLd as buildFaqJsonLd } from "@/lib/faqs"

export const metadata: Metadata = {
  title: "FAQ — Websites, Software & Automation | Digital Mitra",
  description: "Answers about website development, custom software, CRM and ERP, WhatsApp AI automation, digital marketing, pricing, timelines and support.",
  keywords: [
    "digital agency FAQ Kerala",
    "web development questions Kerala",
    "SEO services FAQ",
    "digital marketing FAQ Kerala",
    "website cost Kerala",
    "Digital Mitra FAQ",
  ],
  alternates: { canonical: "https://digitalmitra.co/faq" },
  openGraph: {
    title: "Frequently Asked Questions | Digital Mitra",
    description: "Answers to common questions about our web development, SEO, digital marketing, and automation services for Kerala businesses.",
    url: "https://digitalmitra.co/faq",
    images: ogImages("Frequently Asked Questions"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Digital Mitra",
    description: "Answers to common questions about our digital services for Kerala businesses.",
    images: ogImages("Frequently Asked Questions"),
  },
}

const additionalFaqs = [
  {
    question: "How long does it take to build a website?",
    answer: "Most business websites are delivered within 5–14 days depending on the plan and complexity. A basic landing page can be ready in 5 days, while a full e-commerce site or custom web app takes 10–21 days. We share a clear timeline with every project before we start.",
  },
  {
    question: "How much does a website cost?",
    answer: "Basic Starter is ₹9,999 (one-time) for a simple website with Google Business Profile, basic SEO and social page setup. Complete Starter, our 7-Day Launch Plan with logo and branding, is ₹12,999 (one-time). E-commerce websites start from ₹10,000 based on your needs. These are starting prices; your final quote is confirmed after a short call about your requirements. Visit our Packages page for the full breakdown.",
  },
  {
    question: "How do payments work?",
    answer: "We take 50% in advance and the balance on completion. Prices on our website are starting prices, and your final quote is confirmed after a short call about your requirements. GST is extra and shown separately on your quotation and invoice.",
  },
  {
    question: "Which package is right for me?",
    answer: "If you are not online yet, start with Basic Starter, or Complete Starter for full branding. If you are online but need more customers, choose the Business Growth Plan. If you miss enquiries or do too much work manually, try the WhatsApp AI Agent or the Business Automation System. Not sure? Ask for a free business audit: we visit or call, understand your business and suggest only what you need.",
  },
  {
    question: "Do you work with businesses outside Kerala?",
    answer: "Yes. While we are based in Kerala, we work with clients across India and internationally. Our portfolio includes projects for businesses in the UAE, Qatar and Australia.",
  },
  {
    question: "What is included in your SEO service?",
    answer: "Our one-time SEO + Google Business Profile service (₹5,000) covers profile setup, photos, business details and basic SEO, so customers can find you on Google Search and Maps. For ongoing work, the Business Growth Plan (₹14,999/month) includes monthly SEO updates, Google Profile updates, social media management, website updates and a monthly performance report.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Absolutely. You can start with a basic package and upgrade as your business grows. There are no lock-in contracts on most plans and we make the upgrade process seamless.",
  },
  {
    question: "Do you handle domain and hosting?",
    answer: "Yes. We can register your domain, set up hosting, and manage everything for you. Domain and hosting are renewed annually. We also offer server management and SSL certificates as part of our support plans.",
  },
  {
    question: "What is a Mitra Care support plan?",
    answer: "Mitra Care is our ongoing website support and maintenance service. It includes security updates, backups, bug fixes, content updates, and priority response times. Plans start from a monthly retainer — perfect for businesses that want peace of mind without hiring a full-time developer.",
  },
  {
    question: "Do you provide training after the project is delivered?",
    answer: "Yes. We provide full training for managing your website, CRM, billing software, and any other tools we set up. Training is done via screen share or in-person for clients in Kerala.",
  },
  {
    question: "What is WhatsApp automation and how does it help my business?",
    answer: "WhatsApp automation lets you automatically respond to customer inquiries, send order confirmations, appointment reminders, and follow-up messages — all without manual effort. This saves time, reduces missed leads, and improves customer experience. It works 24/7 even when you're offline.",
  },
  {
    question: "How much do the WhatsApp AI plans cost?",
    answer: "Level 1, the WhatsApp AI Agent, is ₹4,999 one-time with no monthly fee from us. Level 2, Advanced WhatsApp AI, is ₹3,999/month plus a ₹4,999 one-time setup. Level 3, WhatsApp AI + CRM, starts from ₹14,999 setup plus ₹6,999/month. Level 1 is ready in 2–3 days, and you can ask for a free demo first.",
  },
  {
    question: "Are WhatsApp message charges included?",
    answer: "No. WhatsApp (Meta) message charges are separate and billed at actual cost, and fair-use limits apply on monthly plans. Level 1 uses Meta's own Business AI; if Meta starts charging for that AI in future, the charge is from Meta, not from Digital Mitra.",
  },
  {
    question: "How do NFC business cards work?",
    answer: "NFC (Near Field Communication) smart cards let you share your contact details, portfolio, social media links, or any URL with a single tap on another person's smartphone — no app required. Just tap and it opens instantly. They are reusable and can be updated any time.",
  },
  {
    question: "Do you offer company registration services?",
    answer: "Yes. We assist with Private Limited company registration, LLP registration, GST registration, MSME/Udyam registration, and trademark filing. We guide you through the entire process so you can focus on building your business.",
  },
]

const faqs = [...coreFaqs, ...additionalFaqs]

const faqJsonLd = buildFaqJsonLd(faqs)

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqPageClient faqs={faqs} />
    </>
  )
}
