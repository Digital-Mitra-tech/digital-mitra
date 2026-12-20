import type React from "react"
import { ogImages } from "@/lib/seo"
import type { Metadata } from "next"
import Script from "next/script"

import "./globals.css"

import { Onest } from "next/font/google"

const onest = Onest({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-onest",
})

export const metadata: Metadata = {
  // No title template: page titles already carry the brand name, and the
  // previous "%s | Digital Mitra" template produced "… | Digital Mitra | Digital Mitra".
  title: "Digital Mitra — Technology & Digital Growth Partner, Kerala",
  description: "Technology and digital growth partner for businesses in Kerala: websites, custom software, CRM and ERP, WhatsApp AI automation and digital marketing.",
  keywords: [
    "Digital Mitra",
    "website development company in Kerala",
    "software development company in Kerala",
    "business automation solutions",
    "WhatsApp AI automation",
    "CRM and ERP development",
    "digital marketing agency in Kerala",
    "website development in Trivandrum",
    "website development in Kochi",
    "digital agency Kerala",
    "web development Kerala",
    "web development company Kochi",
    "SEO services Kerala",
    "digital marketing Kerala",
    "digital marketing agency Kochi",
    "website design Kerala",
    "AI automation Kerala",
    "NFC business cards Kerala",
    "brand identity Kerala",
    "company registration Kerala",
    "business website Kerala",
    "SEO Trivandrum",
    "web development Calicut",
    "digital marketing Thrissur",
    "Indian businesses",
    "small business tech India",
  ],
  authors: [{ name: "Digital Mitra Team" }],
  creator: "Digital Mitra",
  metadataBase: new URL("https://digitalmitra.co"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://digitalmitra.co",
    title: "Digital Mitra — Your Technology & Digital Growth Partner",
    description: "Websites, custom software, CRM and WhatsApp AI automation for businesses in Kerala and across India. Technology That Moves Your Business Forward.",
    siteName: "Digital Mitra",
    images: ogImages("Your Technology & Digital Growth Partner"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Mitra — Your Technology & Digital Growth Partner",
    description: "Websites, custom software, CRM and WhatsApp AI automation for growing businesses.",
    images: ogImages("Your Technology & Digital Growth Partner"),
    creator: "@digitalmitra",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
    other: [{ rel: "mask-icon", url: "/icon.svg" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
}


const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://digitalmitra.co/#organization",
      "name": "Digital Mitra",
      "description": "Technology and digital growth partner providing website development, custom software, CRM and ERP development, WhatsApp AI automation, digital marketing and branding for businesses in Kerala and across India.",
      "url": "https://digitalmitra.co",
      "logo": { "@type": "ImageObject", "url": "https://digitalmitra.co/logos/logo.svg" },
      "priceRange": "₹₹",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, Credit Card, UPI, Bank Transfer",
      "telephone": "+91-7907935902",
      "email": "hello@digitalmitra.com",
      "openingHours": "Mo-Sa 11:00-19:00",
      "sameAs": [
        "https://www.instagram.com/digitalmitra",
        "https://www.facebook.com/digitalmitra",
        "https://www.linkedin.com/company/digitalmitra",
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kenton Towers, 5A, CV Raman Pillai Rd, DPI, Vazhuthacaud",
        "addressLocality": "Thiruvananthapuram",
        "addressRegion": "Keralam",
        "postalCode": "695014",
        "addressCountry": "IN",
      },
      "areaServed": [
        { "@type": "State", "name": "Kerala" },
        { "@type": "City", "name": "Kochi" },
        { "@type": "City", "name": "Thiruvananthapuram" },
        { "@type": "City", "name": "Kozhikode" },
        { "@type": "City", "name": "Thrissur" },
        { "@type": "City", "name": "Kollam" },
        { "@type": "City", "name": "Kannur" },
        { "@type": "Country", "name": "India" },
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Digital Services for Kerala Businesses",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Website Design & Development", "url": "https://digitalmitra.co/services/business-websites" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Software Development", "url": "https://digitalmitra.co/services/custom-software-development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Digital Marketing", "url": "https://digitalmitra.co/services/seo-local-search" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO Services", "url": "https://digitalmitra.co/services/seo-local-search" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI & Business Automation", "url": "https://digitalmitra.co/services/business-automation" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFC Business Cards", "url": "https://digitalmitra.co/services/nfc-business-cards" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Brand Identity Design", "url": "https://digitalmitra.co/services/brand-identity" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Company Registration", "url": "https://digitalmitra.co/services/company-registration" } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://digitalmitra.co/#website",
      "url": "https://digitalmitra.co",
      "name": "Digital Mitra",
      "description": "Technology That Moves Your Business Forward.",
      "publisher": { "@id": "https://digitalmitra.co/#organization" },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className={`${onest.className} antialiased overflow-x-hidden bg-[#F5F5F5] selection:bg-[#5C82A3] selection:text-white`}>
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3YPPZ47RGC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3YPPZ47RGC');
          `}
        </Script>
        <div className="fixed inset-0 pointer-events-none opacity-[0.015] z-[9999] bg-noise"></div>

        {children}
      </body>
    </html>
  )
}
