import { SupportClient } from "@/components/pages/support-client";
import { ogImages } from "@/lib/seo"
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Website Support & Maintenance Plans | Digital Mitra",
    description: "Mitra Care website support and maintenance plans for businesses in Kerala, with security updates and expert help when you need it.",
    keywords: ["website maintenance Kerala", "website support Kerala", "web maintenance Kochi", "digital support plan Kerala", "Mitra Care"],
    alternates: { canonical: "https://digitalmitra.co/support" },
    openGraph: {
        title: "Website Support & Maintenance Plans | Digital Mitra",
        description: "Dedicated website support and maintenance plans for Kerala businesses. Fast response, security updates, and expert care.",
        url: "https://digitalmitra.co/support",
        images: ogImages("Website Support & Maintenance Plans"),
    },
    twitter: {
        card: "summary_large_image",
        title: "Website Support & Maintenance Plans | Digital Mitra",
        description: "Mitra Care website support and maintenance plans for businesses in Kerala.",
        images: ogImages("Website Support & Maintenance Plans"),
    },
};

export default function SupportPage() {
    return <SupportClient />;
}
