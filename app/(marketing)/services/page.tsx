import { Metadata } from "next"
import { ogImages } from "@/lib/seo"
import { ServicesListingClient } from "@/components/pages/services-listing-client"
import { servicesData } from "@/lib/services-data"

export const metadata: Metadata = {
    title: "Web, Software & Automation Services Kerala | Digital Mitra",
    description: "Website development, custom software, CRM and ERP, WhatsApp AI automation, digital marketing and branding for businesses in Trivandrum, Kochi and Kerala.",
    keywords: [
        "website development services in Kerala",
        "e commerce website development services in kerala",
        "web development company Kerala",
        "software development company in Kerala",
        "CRM and ERP development",
        "WhatsApp AI automation",
        "website development in Trivandrum",
        "website development in Kochi",
        "digital services Kerala",
        "web development Kerala",
        "SEO services Kerala",
        "digital marketing Kerala",
        "business automation Kerala",
        "brand identity Kerala",
    ],
    openGraph: {
        title: "Website, Software & Business Automation Services | Digital Mitra",
        description: "Websites, custom software, CRM, WhatsApp AI automation and digital marketing for businesses in Kerala.",
        url: "https://digitalmitra.co/services",
        images: ogImages("Website, Software & Automation Services"),
    },
    alternates: { canonical: "https://digitalmitra.co/services" },
    twitter: {
        card: "summary_large_image",
        title: "Website, Software & Business Automation Services | Digital Mitra",
        description: "Websites, custom software, CRM, WhatsApp AI automation and digital marketing for businesses in Kerala.",
        images: ogImages("Website, Software & Automation Services"),
    },
}

const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Digital Services by Digital Mitra",
    "description": "Complete ecosystem of digital services for Kerala businesses",
    "url": "https://digitalmitra.co/services",
    "itemListElement": servicesData.map((service, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": service.title,
        "description": service.description,
        "url": `https://digitalmitra.co/services/${service.slug}`,
    })),
}

export default function ServicesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
            />
            <ServicesListingClient />
        </>
    )
}
