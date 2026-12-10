import { PortfolioClient } from "@/components/pages/portfolio-client"
import { ogImages } from "@/lib/seo"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Portfolio — Websites We've Built | Digital Mitra",
  description: "Live websites built by Digital Mitra for healthcare, real estate, construction, retail, education and hospitality businesses in Kerala, India and the Gulf.",
  keywords: [
    "digital agency portfolio Kerala",
    "web development portfolio Kochi",
    "digital marketing case studies Kerala",
    "website design portfolio Kerala",
    "branding portfolio Kerala",
    "Digital Mitra portfolio",
  ],
  openGraph: {
    title: "Portfolio | Digital Mitra — Kerala Digital Agency Projects",
    description: "Web development, branding, and digital marketing projects for businesses across Kerala and India.",
    url: "https://digitalmitra.co/portfolio",
    images: ogImages("Our Work: Live Websites"),
  },
  alternates: { canonical: "https://digitalmitra.co/portfolio" },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Digital Mitra — Kerala Digital Agency Projects",
    description: "Web development, branding, and digital marketing projects for businesses across Kerala and India.",
    images: ogImages("Our Work: Live Websites"),
  },
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="pt-24">
        <PortfolioClient />
      </div>
      <Footer />
    </main>
  )
}
