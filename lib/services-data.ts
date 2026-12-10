export interface ServiceItem {
    title: string;
    slug: string;
    description: string;
    category: string;
    features: string[];
    icon: string;
    seoMeta?: {
        title: string;
        description: string;
        keywords: string[];
    };
    /** Starting prices from the Services & Pricing sheet, shown on the service page. */
    pricing?: { name: string; price: string; note: string; href?: string }[];
    /** Show the full WhatsApp AI plans section on this service page. */
    showWhatsAppAiPlans?: boolean;
}

export interface ServiceCategory {
    title: string;
    slug: string;
    description: string;
    icon: string;
    color: string;
}

export const serviceCategories: ServiceCategory[] = [
    {
        title: "Business Launch",
        slug: "business-launch",
        description: "Everything you need to get your business started the right way.",
        icon: "Rocket",
        color: "#FF6B6B"
    },
    {
        title: "Web & App Development",
        slug: "web-app-development",
        description: "Custom digital solutions built for performance and scale.",
        icon: "Code",
        color: "#4ECDC4"
    },
    {
        title: "Branding & Creative",
        slug: "branding-creative",
        description: "Building memorable brands that stand out in the market.",
        icon: "Palette",
        color: "#FFE66D"
    },
    {
        title: "Digital Marketing",
        slug: "digital-marketing",
        description: "Data-driven marketing to grow your online presence.",
        icon: "Megaphone",
        color: "#FF9F43"
    },
    {
        title: "Automation & AI",
        slug: "automation-ai",
        description: "Streamline your workflows with intelligent automation.",
        icon: "Cpu",
        color: "#5C82A3"
    },
    {
        title: "NFC & QR Ecosystem",
        slug: "nfc-qr-ecosystem",
        description: "Connect the physical and digital world seamlessly.",
        icon: "Smartphone",
        color: "#A29BFE"
    }
];

export const servicesData: ServiceItem[] = [
    {
        title: "Company Registration",
        slug: "company-registration",
        category: "Business Launch",
        description: "Professional assistance with Pvt Ltd, LLP, and GST registration to give your business a legal foundation.",
        features: ["Company/LLP Registration", "GST Registration", "MSME/Udyam Registration", "Trademark Filing", "Startup Consultation"],
        icon: "Building2",
        seoMeta: {
            title: "Company Registration in Kerala: Pvt Ltd, LLP | Digital Mitra",
            description: "Company registration support in Kerala. Pvt Ltd, LLP, GST, MSME registration for businesses in Kochi, Trivandrum, Calicut, and all of Kerala.",
            keywords: ["company registration Kerala", "Pvt Ltd registration Kerala", "GST registration Kerala", "LLP registration Kerala", "MSME registration Kerala", "business registration Kochi", "startup registration Kerala"],
        },
    },
    {
        title: "Website Design & Development",
        slug: "business-websites",
        category: "Web & App Development",
        description: "Professional, responsive websites designed to strengthen your brand, establish credibility and convert visitors into customers.",
        features: ["Premium Landing Pages", "E-commerce Websites", "Custom Web Apps", "Admin Dashboards", "Booking Systems"],
        icon: "Globe",
        pricing: [
            { name: "Basic Starter", price: "₹9,999", note: "One-time · website, Google Profile & social pages", href: "/packages/basic-starter" },
            { name: "Complete Starter", price: "₹12,999", note: "One-time · 7-Day Launch Plan with branding", href: "/packages/launch-plan" },
            { name: "E-commerce Website", price: "From ₹10,000", note: "Based on needs" },
        ],
        seoMeta: {
            title: "Website Development Company in Kerala | Digital Mitra",
            description: "Professional, responsive business websites built to establish credibility and convert visitors into enquiries. For businesses in Trivandrum, Kochi and Kerala.",
            keywords: ["website development company in Kerala", "website development in Trivandrum", "website development in Kochi", "business website Kerala", "e-commerce website Kerala", "website design Kerala"],
        },
    },
    {
        title: "Custom Software Development",
        slug: "custom-software-development",
        category: "Web & App Development",
        description: "Custom-built business applications designed around your workflows, helping you manage customers, operations, billing and business data more efficiently.",
        features: ["Custom CRM Development", "ERP & Operations Systems", "Billing & Invoicing Software", "Inventory Management", "Admin Dashboards & Portals"],
        icon: "Code",
        pricing: [
            { name: "CRM, ERP & Billing Software", price: "From ₹10,000", note: "Based on needs" },
            { name: "Business Automation System", price: "₹49,999", note: "Setup + ₹9,999/month maintenance", href: "/packages/business-automation-system" },
        ],
        seoMeta: {
            title: "Software, CRM & ERP Development in Kerala | Digital Mitra",
            description: "Custom CRM, ERP, billing, inventory and business management software built around your workflows. For businesses in Kerala and across India.",
            keywords: ["software development company in Kerala", "CRM and ERP development", "custom CRM Kerala", "billing software Kerala", "inventory management software", "custom software Kochi", "software development Trivandrum"],
        },
    },
    {
        title: "Branding & Personal Branding",
        slug: "brand-identity",
        category: "Branding & Creative",
        description: "Build a consistent digital identity through professional branding, content strategy and social media presence.",
        features: ["Logo & Brand Identity", "Personal Branding", "Content Strategy", "Social Media Branding", "Packaging Design", "UI/UX Design"],
        icon: "PenTool",
        pricing: [
            { name: "Complete Starter", price: "₹12,999", note: "One-time · includes logo & brand look", href: "/packages/launch-plan" },
            { name: "Personal Branding Plan", price: "From ₹30,000", note: "Per month · 20+ reels, done for you", href: "/packages/personal-branding-plan" },
        ],
        seoMeta: {
            title: "Logo & Brand Identity Design in Kerala | Digital Mitra",
            description: "Professional logo design and brand identity for Kerala businesses. Build a brand that stands out in Kochi, Trivandrum, Calicut, and across Kerala.",
            keywords: ["logo design Kerala", "brand identity Kerala", "logo design Kochi", "branding agency Kerala", "graphic design Kerala", "logo designer Trivandrum"],
        },
    },
    {
        title: "Digital Marketing & SEO",
        slug: "seo-local-search",
        category: "Digital Marketing",
        description: "Improve your online visibility, reach the right audience and generate meaningful business enquiries through strategic digital marketing.",
        features: ["Local SEO", "Google Ads", "Meta Ads", "Content Marketing", "Lead Generation"],
        icon: "Search",
        pricing: [
            { name: "SEO + Google Business Profile", price: "₹5,000", note: "One-time · profile setup, photos, details & basic SEO" },
            { name: "Meta Ads Management", price: "₹6,000", note: "Per month · ad budget separate" },
            { name: "Business Growth Plan", price: "₹14,999", note: "Per month · SEO, Google Profile & social media", href: "/packages/monthly-growth-plan" },
        ],
        seoMeta: {
            title: "Digital Marketing & SEO Agency in Kerala | Digital Mitra",
            description: "SEO, local search and paid advertising that improve your visibility and bring meaningful enquiries, for businesses in Kochi, Trivandrum and Kerala.",
            keywords: ["digital marketing agency in Kerala", "SEO services Kerala", "local SEO Kerala", "SEO company Kochi", "Google Ads Kerala", "SEO agency Trivandrum"],
        },
    },
    {
        title: "AI & Business Automation",
        slug: "business-automation",
        category: "Automation & AI",
        description: "Automate customer communication, manage enquiries and simplify repetitive business processes with intelligent technology.",
        features: ["WhatsApp AI Automation", "AI Chatbots", "CRM Automation", "Lead Tracking Dashboards", "Automated Follow-up Workflows"],
        icon: "Zap",
        pricing: [
            { name: "WhatsApp AI Agent", price: "₹4,999", note: "One-time · no monthly fee from us", href: "#whatsapp-ai" },
            { name: "Advanced WhatsApp AI", price: "₹3,999", note: "Per month + ₹4,999 one-time setup", href: "#whatsapp-ai" },
            { name: "WhatsApp AI + CRM", price: "From ₹14,999", note: "Setup + ₹6,999/month", href: "#whatsapp-ai" },
            { name: "Business Automation System", price: "₹49,999", note: "Setup + ₹9,999/month maintenance", href: "/packages/business-automation-system" },
        ],
        showWhatsAppAiPlans: true,
        seoMeta: {
            title: "Business & WhatsApp AI Automation in Kerala | Digital Mitra",
            description: "Business automation solutions that connect your website, WhatsApp AI automation, CRM and lead tracking into one system. For businesses across Kerala.",
            keywords: ["business automation Kerala", "WhatsApp automation Kerala", "AI chatbot Kerala", "CRM setup Kerala", "workflow automation Kerala", "lead automation Kochi"],
        },
    },
    {
        title: "NFC Business Cards",
        slug: "nfc-business-cards",
        category: "NFC & QR Ecosystem",
        description: "Modern networking tools that allow you to share your profile with a single tap.",
        features: ["NFC Smart Cards", "Google Review QR Systems", "WhatsApp QR Systems", "Smart QR Standees", "Restaurant QR Menus"],
        icon: "CreditCard",
        seoMeta: {
            title: "NFC Business Cards in Kerala | Digital Mitra",
            description: "NFC smart business cards and QR systems for professionals in Kochi, Trivandrum, Calicut, and all of Kerala. Tap to share your profile instantly.",
            keywords: ["NFC business cards Kerala", "NFC cards Kochi", "digital business cards Kerala", "smart visiting cards Kerala", "QR standees Kerala", "Google review QR Kerala"],
        },
    }
];
