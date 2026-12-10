import { AboutClient } from "@/components/pages/about-client";
import { ogImages } from "@/lib/seo"
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Digital Mitra | Technology Partner in Kerala",
    description: "Digital Mitra helps businesses solve everyday challenges with technology: websites, custom software, CRM and ERP, WhatsApp AI automation and marketing.",
    keywords: [
        "about Digital Mitra",
        "digital agency Kerala",
        "who is Digital Mitra",
        "digital agency Kochi",
        "IT company Kerala",
        "web development company Kerala",
        "tech startup Kerala",
    ],
    openGraph: {
        title: "About Digital Mitra | Technology & Digital Growth Partner",
        description: "Building digital solutions around real business needs: websites, custom software and business automation.",
        url: "https://digitalmitra.co/about",
        images: ogImages("Building Digital Solutions Around Real Business Needs"),
    },
    alternates: { canonical: "https://digitalmitra.co/about" },
    twitter: {
        card: "summary_large_image",
        title: "About Digital Mitra | Technology & Digital Growth Partner",
        description: "Building digital solutions around real business needs: websites, custom software and business automation.",
        images: ogImages("Building Digital Solutions Around Real Business Needs"),
    },
};

export default function AboutPage() {
    return <AboutClient />;
}
