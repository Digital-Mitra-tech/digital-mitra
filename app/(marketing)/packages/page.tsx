import { PackagesClient } from "@/components/pages/packages-client";
import { ogImages } from "@/lib/seo"
import { Metadata } from "next";
import { packageDetails } from "@/lib/data";

export const metadata: Metadata = {
    title: "Packages & Pricing — Websites & Automation | Digital Mitra",
    description: "Website, WhatsApp AI and business automation packages with clear setup and monthly pricing, written inclusions, training and ongoing support.",
    keywords: [
        "website development packages Kerala",
        "business automation solutions",
        "WhatsApp AI automation pricing",
        "CRM setup Kerala",
        "digital marketing packages Kerala",
        "website development in Kochi",
        "website development in Trivandrum",
    ],
    openGraph: {
        title: "Packages & Pricing | Digital Mitra",
        description: "Websites, WhatsApp AI automation, CRM and business automation with clear setup and monthly pricing.",
        url: "https://digitalmitra.co/packages",
        images: ogImages("Packages & Pricing"),
    },
    alternates: { canonical: "https://digitalmitra.co/packages" },
    twitter: {
        card: "summary_large_image",
        title: "Packages & Pricing | Digital Mitra",
        description: "Websites, WhatsApp AI automation, CRM and business automation with clear setup and monthly pricing.",
        images: ogImages("Packages & Pricing"),
    },
};

const packagesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Digital Service Packages by Digital Mitra",
    "description": "Website, automation and digital growth packages for businesses in Kerala",
    "url": "https://digitalmitra.co/packages",
    "itemListElement": packageDetails.map((pkg, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": pkg.title,
        "description": pkg.shortDescription,
        "url": `https://digitalmitra.co/packages/${pkg.slug}`,
    })),
};

export default function PackagesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(packagesJsonLd) }}
            />
            <PackagesClient />
        </>
    );
}
