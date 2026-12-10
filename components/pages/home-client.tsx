"use client";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SolutionsSection } from "@/components/solutions-section";
import { AutomationSection } from "@/components/automation-section";
import { IndustriesSection } from "@/components/industries-section";
import { PortfolioSection } from "@/components/portfolio-section";
import { ServicesSection } from "@/components/services-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { ArticlesSection } from "@/components/articles-section";
import { Footer } from "@/components/footer";

export function HomeClient() {
    return (
        <main className="min-h-screen bg-[#FFFFFF]">
            <HeroSection />
            <AboutSection />
            <SolutionsSection />
            <AutomationSection />
            <IndustriesSection />
            <PortfolioSection />
            {/* Packages & pricing (section id="packages") */}
            <ServicesSection />
            {/* Renders only when genuine, approved testimonials exist in lib/testimonials.ts */}
            <TestimonialsSection />
            <FaqSection />
            <ArticlesSection />
            <Footer />
        </main>
    );
}
