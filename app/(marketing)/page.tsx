import { HomeClient } from "@/components/pages/home-client";
import { Metadata } from "next";
import { ogImages } from "@/lib/seo";
import { homeFaqs, faqJsonLd } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Website & Software Development Company in Kerala | Digital Mitra",
  description: "Websites, custom software, CRM and ERP, and WhatsApp AI automation for businesses in Trivandrum, Kochi and across Kerala. Book a free consultation.",
  keywords: [
    "website development company in Kerala",
    "software development company in Kerala",
    "business automation solutions",
    "WhatsApp AI automation",
    "CRM and ERP development",
    "digital marketing agency in Kerala",
    "website development in Trivandrum",
    "website development in Kochi",
    "e commerce website development Kerala",
  ],
  openGraph: {
    title: "Digital Mitra — Your Technology & Digital Growth Partner",
    description: "Websites, custom software, CRM and WhatsApp AI automation for businesses in Kerala. Technology That Moves Your Business Forward.",
    url: "https://digitalmitra.co",
    images: ogImages("Your Technology & Digital Growth Partner", "Websites, custom software and business automation for businesses in Kerala."),
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Mitra — Your Technology & Digital Growth Partner",
    description: "Websites, custom software, CRM and WhatsApp AI automation for businesses in Kerala.",
    images: ogImages("Your Technology & Digital Growth Partner", "Websites, custom software and business automation for businesses in Kerala."),
  },
  alternates: { canonical: "https://digitalmitra.co" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(homeFaqs)) }}
      />
      <HomeClient />
    </>
  );
}
