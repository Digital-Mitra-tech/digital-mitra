/**
 * Packages and plans, as published in the Digital Mitra "Services & Pricing" sheet.
 * - Package pages, the /packages listing, the homepage, the sitemap, OG images and
 *   the chat bot all read from here, so prices only need changing in one place.
 * - Optional fields that are left out are simply not rendered.
 */

export type HighlightIcon = "clock" | "users" | "target" | "payment" | "report" | "video"

export interface PackageDetail {
  slug: string
  title: string
  /** One-line "who it is for", shown on cards */
  tagline: string
  group: "one-time" | "monthly"
  price: string
  /** Short line shown under the price, e.g. "One-time · Ready in 7 days" */
  priceNote: string
  isRecurring: boolean
  popular?: boolean
  mrp: string
  shortDescription: string
  hero: { headline: string; subHeadline: string; ctaPrimary: string; ctaSecondary: string }
  /** Three short facts shown in the package page hero */
  highlights: { icon: HighlightIcon; title: string; text: string }[]
  whatsIncluded: { title: string; detail: string }[]
  whatsNotIncluded: string[]
  benefits?: string[]
  targetAudience?: string[]
  pricingBreakdown: {
    lumpsum: { label: string; amount: string }[]
    optionalAddons: { slug: string; title: string; price: string }[]
  }
  paymentOptions?: string[]
  /** Leave `steps` empty to hide the process section */
  timeline: { totalDays: string; steps: { dayRange: string; activity: string }[] }
  onboardingChecklist?: string[]
  deliveryNotes?: string
  technicalStack?: Record<string, string>
  supportSLA?: { includedSLA: string }
  faqs: { q: string; a: string }[]
  testimonials: { name: string; city: string; quote: string }[]
  seoMeta: { title: string; description: string; keywords: string[] }
  socialShare: { title: string; description: string; image: string }
  cta: { primary: string; secondary: string; demoAvailable: boolean }
  refundPolicy?: string
  terms?: string
}

export const packageDetails: PackageDetail[] = [
  // ---------------------------------------------------------------- One-time
  {
    slug: "basic-starter",
    title: "Basic Starter",
    tagline: "For small businesses that just need a simple online presence.",
    group: "one-time",
    price: "₹9,999",
    priceNote: "One-time",
    isRecurring: false,
    mrp: "",
    shortDescription: "A simple business website, Google Business Profile setup, basic SEO and Instagram & Facebook page setup, with start-up guidance. For small businesses that need a simple online presence.",
    hero: {
      headline: "A Simple, Professional Online Presence",
      subHeadline: "Your website, Google Business Profile and social media pages set up properly, so customers can find you and contact you.",
      ctaPrimary: "Get Started",
      ctaSecondary: "Talk on WhatsApp",
    },
    highlights: [
      { icon: "payment", title: "One-Time Fee", text: "50% advance, balance on completion" },
      { icon: "target", title: "Clear Scope", text: "Written inclusions" },
      { icon: "users", title: "Guidance", text: "Start-up guidance included" },
    ],
    whatsIncluded: [
      { title: "Simple business website", detail: "A clean website that presents your business, your services and how to contact you." },
      { title: "Google Business Profile setup", detail: "Your profile set up with your business details, so customers can find you on Google Search and Maps." },
      { title: "Basic SEO so customers find you", detail: "Essential on-page SEO, so Google understands what you offer and where you are." },
      { title: "Instagram & Facebook page setup", detail: "Your business pages set up with your details, profile images and contact buttons." },
      { title: "Start-up guidance", detail: "Practical guidance on using your new online presence to reach and respond to customers." },
    ],
    whatsNotIncluded: [
      "Logo & brand look (included in Complete Starter)",
      "WhatsApp Business & AI agent setup",
      "Ad spend",
      "Monthly maintenance",
    ],
    pricingBreakdown: {
      lumpsum: [{ label: "One-time investment", amount: "₹9,999" }],
      optionalAddons: [],
    },
    timeline: { totalDays: "", steps: [] },
    faqs: [],
    testimonials: [],
    seoMeta: {
      title: "Basic Starter Website Package | Digital Mitra",
      description: "Basic Starter, ₹9,999 one-time: a simple business website, Google Business Profile, basic SEO and Instagram & Facebook page setup.",
      keywords: ["website package Kerala", "small business website", "Google Business Profile setup", "basic SEO"],
    },
    socialShare: {
      title: "Basic Starter | Digital Mitra",
      description: "A simple online presence for small businesses: website, Google Business Profile and social pages.",
      image: "/api/og?slug=basic-starter",
    },
    cta: { primary: "Get Started", secondary: "Talk on WhatsApp", demoAvailable: false },
  },
  {
    slug: "launch-plan",
    title: "Complete Starter",
    tagline: "Our 7-Day Launch Plan: launch with a strong brand.",
    group: "one-time",
    price: "₹12,999",
    priceNote: "One-time · Ready in 7 days",
    isRecurring: false,
    mrp: "",
    shortDescription: "Our 7-Day Launch Plan: a professional website, Google Business Profile with basic SEO, WhatsApp Business with AI agent training, Instagram & Facebook pages, your logo and brand look, and ready-to-post launch content. Delivered in 7 working days.",
    hero: {
      headline: "Get Your Business Online in 7 Days",
      subHeadline: "Website, Google Business Profile, WhatsApp Business, social media pages and your brand look, built and set up for you in 7 working days.",
      ctaPrimary: "Book Your Launch Slot",
      ctaSecondary: "Chat with Us on WhatsApp",
    },
    highlights: [
      { icon: "clock", title: "Ready in 7 Days", text: "From receipt of your details" },
      { icon: "payment", title: "50% Advance", text: "Balance on completion" },
      { icon: "target", title: "Clear Scope", text: "Written inclusions" },
    ],
    whatsIncluded: [
      { title: "Professional business website", detail: "A mobile-friendly website with Click-to-WhatsApp and a basic SEO foundation." },
      { title: "Google Business Profile + basic SEO", detail: "Profile setup and verification, with basic local SEO so customers can find you on Google Search and Maps." },
      { title: "WhatsApp Business setup & AI agent training", detail: "WhatsApp Business with auto-replies, away messages and a product catalogue (up to 10 items), plus AI agent training on your products and services." },
      { title: "Instagram & Facebook page setup", detail: "Branded Facebook and Instagram profiles with clear bios and contact buttons." },
      { title: "Logo & brand look", detail: "A custom logo (with 2 revision rounds) and a consistent brand look across all your platforms." },
      { title: "Ready-to-post launch content", detail: "5 designed social media posts with captions, ready to publish." },
      { title: "Domain for the first year", detail: "A .com or .in domain included for the first year." },
    ],
    whatsNotIncluded: [
      "Ongoing ad spend",
      "Monthly maintenance",
      "Advanced CRM",
    ],
    benefits: [
      "Launch in 7 working days",
      "A professional, consistent first impression on every platform",
      "Enquiries reach you on WhatsApp from day one",
    ],
    targetAudience: [
      "New Businesses & Startups",
      "Local Service Providers (Plumbers, Salons, etc.)",
      "Retail Shops & Restaurants",
      "Clinics & Consultants",
    ],
    pricingBreakdown: {
      lumpsum: [{ label: "One-time investment", amount: "₹12,999" }],
      optionalAddons: [],
    },
    paymentOptions: ["UPI", "Netbanking", "Card"],
    timeline: {
      totalDays: "7",
      steps: [
        { dayRange: "Day 1-2", activity: "Brand Discovery: Finalise your logo and brand look, and gather business details." },
        { dayRange: "Day 3-4", activity: "Design & Development: Build the website and create your launch posts." },
        { dayRange: "Day 5", activity: "WhatsApp Setup: WhatsApp Business, auto-replies, catalogue and AI agent training." },
        { dayRange: "Day 6", activity: "Profile Setup: Google Business Profile setup and verification, and social media branding." },
        { dayRange: "Day 7", activity: "Handover & Launch: You are open for business online." },
      ],
    },
    onboardingChecklist: [
      "Basic business information & contact details",
      "Preferred domain name",
      "List of up to 10 products/services for WhatsApp",
      "Any existing images/logos",
    ],
    deliveryNotes: "Delivered within 7 working days of receiving your onboarding details.",
    technicalStack: {
      cms: "Modern, high-speed web stack",
      hosting: "Included for 1st year",
    },
    supportSLA: {
      includedSLA: "Basic support during the 7-day setup phase",
    },
    faqs: [],
    testimonials: [],
    seoMeta: {
      title: "Complete Starter: 7-Day Launch Plan | Digital Mitra",
      description: "Complete Starter, ₹12,999 one-time: website, Google Business Profile, WhatsApp Business with AI agent training, social pages, logo and launch content in 7 days.",
      keywords: ["launch plan", "7-day launch plan", "website setup", "business online", "digital presence package"],
    },
    socialShare: {
      title: "Complete Starter: The 7-Day Launch Plan | Digital Mitra",
      description: "Get your business online in 7 days, with a strong brand from day one.",
      image: "/api/og?slug=launch-plan",
    },
    cta: { primary: "Launch Now", secondary: "Schedule a Call", demoAvailable: false },
    refundPolicy: "Standard refund policy.",
    terms: "Standard T&Cs apply.",
  },
  {
    slug: "business-automation-system",
    title: "Business Automation System",
    tagline: "For growing businesses that want less manual work.",
    group: "one-time",
    price: "₹49,999 setup",
    priceNote: "+ ₹9,999/month maintenance",
    isRecurring: true,
    mrp: "",
    shortDescription: "Plus ₹9,999/month maintenance & support. One connected system for your website, WhatsApp communication, customer management and lead tracking, with staff training and priority support.",
    hero: {
      headline: "Turn Your Business Into a Smarter, Connected System",
      subHeadline: "Your website, WhatsApp automation, CRM and lead dashboard working together as one integrated solution, so no enquiry is missed and every follow-up happens on time.",
      ctaPrimary: "Request a Personalised Demo",
      ctaSecondary: "Speak to Our Team",
    },
    highlights: [
      { icon: "clock", title: "14–21 Days", text: "Typical setup time" },
      { icon: "users", title: "Staff Training", text: "Your team onboarded" },
      { icon: "target", title: "Clear Scope", text: "Written inclusions" },
    ],
    whatsIncluded: [
      { title: "Advanced multi-page website", detail: "A multi-page website for your services, with enquiries flowing into your CRM." },
      { title: "WhatsApp automation", detail: "Automated replies and follow-up workflows on WhatsApp." },
      { title: "CRM to track every customer", detail: "Every customer and enquiry recorded in one place." },
      { title: "Lead dashboard", detail: "See every lead and its status at a glance." },
      { title: "Staff training", detail: "Training for your team to use the system." },
      { title: "Priority support", detail: "A dedicated support channel for your business." },
    ],
    whatsNotIncluded: [
      "Ad spend",
      "Custom software development outside scope",
    ],
    benefits: [
      "Every enquiry captured and tracked in one place",
      "Automated responses and follow-ups on WhatsApp",
      "A system your team is trained to use, with ongoing support",
    ],
    targetAudience: [
      "Established businesses",
      "Enterprises",
    ],
    pricingBreakdown: {
      lumpsum: [
        { label: "Setup fee", amount: "₹49,999" },
        { label: "Maintenance", amount: "₹9,999/month" },
      ],
      optionalAddons: [],
    },
    paymentOptions: ["Card", "Bank Transfer"],
    timeline: {
      totalDays: "14-21",
      steps: [
        { dayRange: "Phase 1", activity: "Requirements Gathering: Multi-page website planning and CRM mapping" },
        { dayRange: "Phase 2", activity: "Core Development: Building website and WhatsApp automation flows" },
        { dayRange: "Phase 3", activity: "CRM & Dashboard Setup: Lead dashboard integration and data sync" },
        { dayRange: "Phase 4", activity: "Training & Support: Staff training sessions and priority support setup" },
        { dayRange: "Phase 5", activity: "Final Testing & Go-Live: Quality assurance and system deployment" },
      ],
    },
    onboardingChecklist: [
      "Business processes documentation",
      "Team access",
      "Integration requirements",
    ],
    deliveryNotes: "Requires active client involvement for setup.",
    technicalStack: {
      cms: "Advanced CMS",
      crm: "Integrated CRM",
      automation: "WhatsApp API & Zapier/Make",
    },
    supportSLA: {
      includedSLA: "Priority support with dedicated manager",
    },
    faqs: [],
    testimonials: [],
    seoMeta: {
      title: "Business Automation System | Digital Mitra",
      description: "Business automation solution for growing businesses: advanced website, WhatsApp AI automation, CRM and lead dashboard. ₹49,999 setup + ₹9,999/month.",
      keywords: ["business automation solutions", "WhatsApp AI automation", "CRM setup Kerala", "lead management system"],
    },
    socialShare: {
      title: "Business Automation System | Digital Mitra",
      description: "Website, WhatsApp automation, CRM and lead tracking in one connected system.",
      image: "/api/og?slug=business-automation-system",
    },
    cta: { primary: "Start Automation", secondary: "Book a Strategy Call", demoAvailable: true },
    refundPolicy: "Case-by-case basis.",
    terms: "Setup fee is non-refundable after work begins.",
  },

  // ---------------------------------------------------------------- Monthly
  {
    slug: "monthly-growth-plan",
    title: "Business Growth Plan",
    tagline: "For businesses that want more customers from Google and social media, every month.",
    group: "monthly",
    price: "₹14,999/mo",
    priceNote: "Monthly",
    isRecurring: true,
    popular: true,
    mrp: "",
    shortDescription: "Monthly SEO updates, Google Business Profile updates, social media management and website updates, with a performance report and strategy call every month. Optional Meta Ads management at ₹6,000/month (ad budget separate).",
    hero: {
      headline: "Stay Visible on Google and Social Media, Every Month",
      subHeadline: "SEO updates, Google Business Profile updates, social media management and website updates, with a monthly performance report and strategy call.",
      ctaPrimary: "Get Growth Plan",
      ctaSecondary: "Compare Plans",
    },
    highlights: [
      { icon: "report", title: "Monthly Report", text: "See how you are performing" },
      { icon: "users", title: "Strategy Call", text: "Every month" },
      { icon: "target", title: "Clear Scope", text: "Written inclusions" },
    ],
    whatsIncluded: [
      { title: "Monthly SEO updates", detail: "Ongoing on-page SEO updates to keep your website visible on Google." },
      { title: "Google Profile updates", detail: "Regular updates to your Google Business Profile: posts, photos and business details." },
      { title: "Social media management", detail: "Planning and posting on your business social media pages." },
      { title: "Website updates", detail: "Regular content updates and maintenance for your website." },
      { title: "Performance report", detail: "A monthly report on how your website, Google profile and social media are performing." },
      { title: "Strategy help & call", detail: "A monthly call to review results and plan the next steps." },
    ],
    whatsNotIncluded: [
      "Ad budget",
      "Major website redesigns",
    ],
    pricingBreakdown: {
      lumpsum: [{ label: "Monthly fee", amount: "₹14,999/month" }],
      optionalAddons: [
        { slug: "meta-ads", title: "Meta Ads Management (ad budget separate)", price: "₹6,000/month" },
      ],
    },
    paymentOptions: ["Card", "UPI"],
    timeline: {
      totalDays: "Monthly",
      steps: [
        { dayRange: "Week 1", activity: "Strategy & Planning: Strategy call and the plan for the month's SEO, Google Profile and social media work" },
        { dayRange: "Week 2", activity: "Updates: Website updates and Google Business Profile updates" },
        { dayRange: "Week 3", activity: "SEO & Social Media: Monthly SEO updates and ongoing social media management" },
        { dayRange: "Week 4", activity: "Review & Reporting: Monthly performance report and next month's priorities" },
      ],
    },
    onboardingChecklist: [
      "Access to social accounts",
      "Brand assets",
      "Goals and KPIs",
    ],
    deliveryNotes: "Ongoing monthly service.",
    technicalStack: {
      cms: "Existing website",
      analytics: "Google Analytics & Meta Pixel",
    },
    supportSLA: {
      includedSLA: "Priority email and WhatsApp support",
    },
    faqs: [],
    testimonials: [],
    seoMeta: {
      title: "Business Growth Plan: Monthly SEO & Social | Digital Mitra",
      description: "Business Growth Plan, ₹14,999/month: SEO updates, Google Profile updates, social media management, website updates and a monthly report.",
      keywords: ["monthly growth plan", "monthly SEO Kerala", "social media management Kerala", "digital marketing"],
    },
    socialShare: {
      title: "Business Growth Plan | Digital Mitra",
      description: "More customers from Google and social media, every month.",
      image: "/api/og?slug=monthly-growth-plan",
    },
    cta: { primary: "Subscribe", secondary: "Talk to Sales", demoAvailable: false },
    refundPolicy: "Cancel anytime.",
    terms: "Monthly billing.",
  },
  {
    slug: "personal-branding-plan",
    title: "Personal Branding Plan",
    tagline: "For owners, doctors, coaches and professionals who want to be the face of their brand.",
    group: "monthly",
    price: "From ₹30,000/mo",
    priceNote: "Monthly · Done-for-you content",
    isRecurring: true,
    mrp: "",
    shortDescription: "Done-for-you content for owners, doctors, coaches and professionals: 20+ reels every month, content planning, scripts and hooks, professional shooting, editing and captions, profile optimisation, Instagram handling and a monthly growth report.",
    hero: {
      headline: "Become the Face of Your Brand",
      subHeadline: "Done-for-you content: planning, scripts, professional shooting, editing and Instagram handling, with 20+ reels every month.",
      ctaPrimary: "Discuss Personal Branding",
      ctaSecondary: "Talk on WhatsApp",
    },
    highlights: [
      { icon: "video", title: "20+ Reels", text: "Every month" },
      { icon: "users", title: "Done for You", text: "Scripts, shoots & editing" },
      { icon: "report", title: "Growth Report", text: "Every month" },
    ],
    whatsIncluded: [
      { title: "20+ reels every month", detail: "At least 20 short-form reels produced for you every month." },
      { title: "Content planning", detail: "A monthly content plan built around your expertise and your audience." },
      { title: "Scripts & hooks", detail: "Scripts and opening hooks written for your reels." },
      { title: "Professional shooting", detail: "Professional video shoots for your content." },
      { title: "Editing & captions", detail: "Every reel edited, with captions added." },
      { title: "Profile optimisation", detail: "Your Instagram profile optimised so visitors understand who you are and how to reach you." },
      { title: "Instagram handling", detail: "Posting and day-to-day handling of your Instagram account." },
      { title: "Monthly growth report", detail: "A monthly report on how your profile and content are growing." },
    ],
    whatsNotIncluded: [
      "Ad budget",
    ],
    pricingBreakdown: {
      lumpsum: [{ label: "Monthly fee", amount: "From ₹30,000/month" }],
      optionalAddons: [],
    },
    timeline: { totalDays: "Monthly", steps: [] },
    faqs: [],
    testimonials: [],
    seoMeta: {
      title: "Personal Branding Plan for Professionals | Digital Mitra",
      description: "Personal Branding Plan from ₹30,000/month: 20+ reels a month, scripts, professional shooting, editing and Instagram handling, done for you.",
      keywords: ["personal branding Kerala", "personal branding for doctors", "Instagram reels agency Kerala", "done-for-you content"],
    },
    socialShare: {
      title: "Personal Branding Plan | Digital Mitra",
      description: "Done-for-you content for owners, doctors, coaches and professionals.",
      image: "/api/og?slug=personal-branding-plan",
    },
    cta: { primary: "Discuss Personal Branding", secondary: "Talk on WhatsApp", demoAvailable: false },
  },
]

/** Individual services, priced separately (from the Services & Pricing sheet). */
export const individualServices = [
  {
    name: "SEO + Google Business Profile",
    description: "Get found on Google Search and Maps: profile setup, photos, details and basic SEO.",
    price: "₹5,000",
    billing: "One-time",
    href: "/services/seo-local-search",
  },
  {
    name: "WhatsApp AI Agent",
    description: "AI answers customer enquiries for you, trained on your products, services and prices. Understands Malayalam, English and voice messages.",
    price: "₹4,999",
    billing: "One-time · no monthly fee from us",
    href: "#whatsapp-ai",
  },
  {
    name: "Advanced WhatsApp AI",
    description: "Our most capable AI assistant: more natural, human-like conversations and smarter handling of customer chats.",
    price: "₹3,999",
    billing: "Per month + ₹4,999 one-time setup",
    href: "#whatsapp-ai",
  },
  {
    name: "Meta Ads Management",
    description: "We plan and run your Facebook & Instagram ads. Ad budget is paid separately by you.",
    price: "₹6,000",
    billing: "Per month",
    href: "/services/seo-local-search",
  },
  {
    name: "E-commerce Website",
    description: "Your own online store to sell products.",
    price: "From ₹10,000",
    billing: "Based on needs",
    href: "/services/business-websites",
  },
  {
    name: "CRM, ERP & Billing Software",
    description: "Software built around how your business works: customers, stock, billing and staff.",
    price: "From ₹10,000",
    billing: "Based on needs",
    href: "/services/custom-software-development",
  },
]

/** Splits "From ₹30,000/mo" into { prefix: "From", amount: "₹30,000", suffix: "/mo" } for display. */
export function splitPrice(price: string) {
  const m = price.match(/^(.*?)(₹[\d,]+)(.*)$/)
  if (!m) return { prefix: "", amount: price, suffix: "" }
  return { prefix: m[1].trim(), amount: m[2], suffix: m[3].trim() }
}

/** Commercial terms that apply to every package (from the Services & Pricing sheet). */
export const pricingTerms = {
  payment: "50% advance, balance on completion.",
  startingPrices: "Prices shown are starting prices. Your final quote is confirmed after a short call about your requirements.",
  gst: "GST extra.",
}



export const supportPlanDetails = [
  {
    slug: "mitra-care",
    title: "Mitra Care",
    price: "₹99",
    period: "month",
    shortDescription: "Entry-level maintenance for uptime and basic fixes.",
    includedServices: [
      { title: "Website monitoring", detail: "Automated uptime checks, HTTP error monitoring." },
      { title: "Essential fixes", detail: "Minor bug fixes and patch updates (fair usage)." },
      { title: "Monthly backups", detail: "Site and DB backup retained for 30 days." },
      { title: "Email/chat support (48h)", detail: "Ticket-based support with 48-hour response." },
      { title: "VyapariHub updates", detail: "Basic listing information updates once a month." }
    ],
    exclusions: [
      "Design overhauls or major feature changes",
      "Emergency SLA response",
      "Third-party license renewal costs"
    ],
    sla: {
      responseTime: "48–72 hours",
      criticalIssueHandling: "Escalation possible with upgrade to Care+ or Pro",
      supportHours: "Mon–Sat, 11 AM–7 PM IST"
    },
    onboarding: [
      "Access to hosting & CMS",
      "Admin user for CMS",
      "Business contact for tickets"
    ],
    upgradePath: ["mitra-care-plus", "mitra-pro", "mitra-max-support"],
    cancellation: "Cancel any time. Service continues until the end of paid billing cycle.",
    faqs: [
      { q: "Can you restore if my site breaks?", a: "Yes — we will attempt restoration from the latest backup. If restoration fails, additional dev charges may apply." }
    ],
    seoMeta: {
      title: "Mitra Care — Affordable Maintenance | Digital Mitra",
      description: "Basic maintenance plan for business websites: monitoring, backups and essential fixes. Affordable monthly support."
    },
    socialShare: {
      title: "Mitra Care — Affordable Maintenance | Digital Mitra",
      description: "Basic maintenance plan for business websites.",
      image: "/api/og?slug=mitra-care"
    }
  },

  {
    slug: "mitra-care-plus",
    title: "Mitra Care+",
    price: "₹299",
    period: "month",
    shortDescription: "Popular support plan with regular updates and faster response.",
    includedServices: [
      { title: "Everything in Mitra Care", detail: "All base-level services included." },
      { title: "3 monthly website edits", detail: "Small content/section changes (text/images) — up to 3 per month." },
      { title: "CRM & Billing support", detail: "Help with workflows, invoice templates and payment link issues." },
      { title: "Priority response (same-day)", detail: "Tickets in the Care+ queue are handled same day during business hours." },
      { title: "WhatsApp helpdesk access", detail: "Quick clarifications and small requests via WhatsApp." },
      { title: "Monthly SEO checks", detail: "Quick technical checks and suggestions for immediate improvement." }
    ],
    exclusions: [
      "Major content writing beyond small edits",
      "Large UI/UX redesigns",
      "Paid third-party service fees"
    ],
    sla: {
      responseTime: "Same-day during business hours (Mon–Sat)",
      criticalIssueHandling: "Priority handling; emergency phone support available as paid option"
    },
    onboarding: [
      "Direct WhatsApp connection",
      "Access to CRM admin",
      "Preferred contacts for approvals"
    ],
    upgradePath: ["mitra-pro", "mitra-max-support"],
    cancellation: "Cancel any time. We will bill the current month and stop renewals.",
    faqs: [
      { q: "Can Care+ handle urgent changes?", a: "Yes — same-day response for small urgent fixes. Complex tasks may require a quote." }
    ],
    seoMeta: {
      title: "Mitra Care+ — Priority Support | Digital Mitra",
      description: "Priority monthly support plan with website edits, CRM help and faster response times. Ideal for active businesses."
    },
    socialShare: {
      title: "Mitra Care+ — Priority Support | Digital Mitra",
      description: "Priority monthly support plan with website edits and CRM help.",
      image: "/api/og?slug=mitra-care-plus"
    }
  },

  {
    slug: "mitra-pro",
    title: "Mitra Pro",
    price: "₹799",
    period: "month",
    shortDescription: "Comprehensive support and growth-focused maintenance for serious businesses.",
    includedServices: [
      { title: "Unlimited content changes", detail: "Fair usage policy applies; typical small updates fulfilled within SLA." },
      { title: "Monthly SEO optimization", detail: "On-page improvements, meta updates and technical fixes." },
      { title: "1 blog post/month", detail: "Short blog (500–700 words) to support SEO efforts." },
      { title: "CRM automation improvements", detail: "Refinements to workflows and templates." },
      { title: "Google Business Profile fixes", detail: "Issue resolution and guidance for GBP." },
      { title: "1 creative design/month", detail: "Banner/graphic for social or website use." },
      { title: "Dedicated support manager", detail: "Single point of contact for requests and strategy." },
      { title: "Phone support", detail: "Phone calls for urgent discussions during business hours." }
    ],
    exclusions: ["Large custom development beyond support scope", "Ongoing ad management (available separately)"],
    sla: {
      responseTime: "12–24 hours for most issues",
      criticalIssueHandling: "Dedicated manager triages and coordinates resolution",
      supportHours: "Extended hours available for Pro clients"
    },
    onboarding: [
      "Kickoff call with account manager",
      "Shared ticketing & priority channels",
      "Access to analytics & ad accounts if needed"
    ],
    upgradePath: ["mitra-max-support"],
    cancellation: "30-day notice recommended for smooth handover.",
    faqs: [
      { q: "What does 'unlimited' mean?", a: "Unlimited small changes within a fair usage policy. Large feature builds are quoted separately." }
    ],
    seoMeta: {
      title: "Mitra Pro — Growth Support | Digital Mitra",
      description: "Full-service monthly support with unlimited small updates, SEO optimization and a dedicated account manager."
    },
    socialShare: {
      title: "Mitra Pro — Growth Support | Digital Mitra",
      description: "Full-service monthly support with unlimited small updates and SEO optimization.",
      image: "/api/og?slug=mitra-pro"
    }
  },

  {
    slug: "mitra-max-support",
    title: "Mitra MAX Support",
    price: "₹1,499",
    period: "month",
    shortDescription: "Top-tier support including strategic consulting, AI maintenance and highest priority response.",
    includedServices: [
      { title: "All Pro features", detail: "Everything in Mitra Pro included." },
      { title: "AI chatbot updates", detail: "Ongoing training, flow updates and handover rules." },
      { title: "Monthly strategy call", detail: "30–60 minute call to review performance and plan next actions." },
      { title: "Performance reporting", detail: "Monthly KPI reports and recommendations." },
      { title: "Top-priority support", detail: "Fastest SLA and direct escalation to senior engineers." }
    ],
    exclusions: ["Paid ad spend, major bespoke platform rebuilds"],
    sla: {
      responseTime: "Critical issues: within 4–8 hours; General: within 12 hours",
      criticalIssueHandling: "Immediate escalation to engineering & manager",
      supportHours: "24x6 for critical issues (Mon–Sat)"
    },
    onboarding: [
      "Dedicated onboarding call and plan",
      "Integration review for AI/chatbot",
      "Account health check & optimisation plan"
    ],
    upgradePath: [],
    cancellation: "Requires 30 days notice. Performance review prior to cancellation is offered.",
    faqs: [
      { q: "Is strategic consulting included?", a: "Yes — monthly strategy calls and ad-hoc recommendations are part of the plan." }
    ],
    seoMeta: {
      title: "Mitra MAX Support — Premium | Digital Mitra",
      description: "Premium monthly support for businesses that want strategic guidance, AI maintenance and top-tier SLAs.",
    },
    socialShare: {
      title: "Mitra MAX Support — Premium | Digital Mitra",
      description: "Premium monthly support for businesses that want strategic guidance.",
      image: "/api/og?slug=mitra-max-support"
    }
  }
];

/**
 * Helper: export a compact listing array (useful for lists & cards).
 * These are concise and reference the detailed objects above by slug.
 */
export const packages = packageDetails.map(p => ({
  slug: p.slug,
  title: p.title,
  price: p.price,
  priceNote: p.priceNote,
  tagline: p.tagline,
  description: p.shortDescription,
  features: p.whatsIncluded.slice(0, 6).map(f => f.title),
  popular: Boolean(p.popular),
  longDescription: p.shortDescription
}));

/** Packages featured on the homepage, in display order. The full range is on /packages. */
export const homepagePackageSlugs = ["launch-plan", "monthly-growth-plan", "business-automation-system"]
export const homepagePackages = homepagePackageSlugs
  .map((slug) => packages.find((p) => p.slug === slug))
  .filter((p): p is (typeof packages)[number] => Boolean(p))

export const supportPlans = supportPlanDetails.map(sp => ({
  slug: sp.slug,
  title: sp.title,
  price: sp.price,
  period: `/${sp.period}`,
  description: sp.shortDescription,
  features: sp.includedServices.slice(0, 6).map(s => s.title),
  highlight: sp.slug === "mitra-care-plus",
  longDescription: sp.shortDescription
}));

