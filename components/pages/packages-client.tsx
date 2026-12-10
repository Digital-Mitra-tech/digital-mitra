"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Check, Zap, FileText, GraduationCap, Wrench, ReceiptText, Phone, MessageCircle } from "lucide-react"
import { packageDetails, individualServices, pricingTerms, splitPrice, type PackageDetail } from "@/lib/data"
import { siteConfig, whatsappLink, whatsappMessages } from "@/lib/site-config"
import { Footer } from "@/components/footer"
import { WhatsAppAiPlans } from "@/components/whatsapp-ai-plans"

const packageGroups = [
    {
        id: "one-time",
        number: 1,
        title: "One-Time",
        accent: "Packages",
        intro: "Pay once for a defined setup. The Business Automation System adds a monthly maintenance fee.",
        items: packageDetails.filter((p) => p.group === "one-time"),
    },
    {
        id: "monthly",
        number: 2,
        title: "Monthly",
        accent: "Plans",
        intro: "Ongoing work, every month, to keep your business visible and growing.",
        items: packageDetails.filter((p) => p.group === "monthly"),
    },
]

const sectionLinks = [
    { href: "#one-time", label: "One-time packages" },
    { href: "#monthly", label: "Monthly plans" },
    { href: "#whatsapp-ai", label: "WhatsApp AI" },
    { href: "#individual-services", label: "Individual services" },
]

const linkClass = "font-black underline decoration-2 underline-offset-2 hover:text-[#41698C]"

const chooser: { quote: string; answer: ReactNode }[] = [
    {
        quote: "I'm not online yet.",
        answer: (
            <>
                Start with <Link href="/packages/basic-starter" className={linkClass}>Basic Starter</Link>, or{" "}
                <Link href="/packages/launch-plan" className={linkClass}>Complete Starter</Link> for full branding.
            </>
        ),
    },
    {
        quote: "I'm online but need more customers.",
        answer: (
            <>
                Choose the <Link href="/packages/monthly-growth-plan" className={linkClass}>Business Growth Plan</Link>.
            </>
        ),
    },
    {
        quote: "I miss enquiries or do too much manually.",
        answer: (
            <>
                Try the <a href="#whatsapp-ai" className={linkClass}>WhatsApp AI Agent</a> or the{" "}
                <Link href="/packages/business-automation-system" className={linkClass}>Business Automation System</Link>.
            </>
        ),
    },
    {
        quote: "I want to be the face of my brand.",
        answer: (
            <>
                Choose the <Link href="/packages/personal-branding-plan" className={linkClass}>Personal Branding Plan</Link>.
            </>
        ),
    },
]

const pricingNotes = [
    { title: "Starting prices", text: pricingTerms.startingPrices },
    { title: "Payment", text: `${pricingTerms.payment}` },
    { title: "GST", text: "GST is extra and shown separately on your quotation and invoice." },
    { title: "Setup & monthly fees", text: "One-time fees cover planning, design, development, setup and handover. Monthly fees cover the ongoing work listed in each plan; fair-use limits apply." },
    { title: "Third-party charges", text: "Domain renewals, hosting beyond the included period, WhatsApp (Meta) message charges and other software subscriptions are billed at actual cost." },
    { title: "Advertising budgets", text: "Ad spend on Meta, Google or other platforms is paid separately and is not part of any management fee." },
]

function badgeFor(pkg: PackageDetail) {
    if (pkg.group === "monthly") return "Monthly Plan"
    if (/^\d+$/.test(pkg.timeline.totalDays)) return `${pkg.timeline.totalDays} Days Delivery`
    if (pkg.pricingBreakdown.lumpsum.length > 1) return "Setup + Monthly"
    return "One-Time Package"
}

function PackageRow({ pkg, index }: { pkg: PackageDetail; index: number }) {
    const shown = pkg.whatsIncluded.slice(0, 4)
    const price = splitPrice(pkg.price)
    const more = pkg.whatsIncluded.length - shown.length

    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative"
        >
            {/* Card Shadow Offset */}
            <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300"></div>

            <div className={`relative bg-white border-[4px] border-black rounded-[2rem] overflow-hidden transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 ${pkg.popular ? "ring-4 ring-[#5C82A3]/30" : ""}`}>
                {/* Type Badge */}
                <div className="absolute top-0 left-0 bg-black text-white text-[9px] font-black px-6 py-2.5 border-r-[4px] border-b-[4px] border-black z-20 rounded-br-2xl uppercase tracking-[0.2em]">
                    {badgeFor(pkg)}
                </div>
                {pkg.popular && (
                    <div className="absolute top-0 right-0 bg-[#5C82A3] text-white text-[9px] font-black px-5 py-2.5 border-l-[4px] border-b-[4px] border-black z-20 rounded-bl-2xl uppercase tracking-[0.2em]">
                        Most Popular
                    </div>
                )}

                <div className="flex flex-col lg:grid lg:grid-cols-[1.4fr_1fr_1.3fr_0.8fr] divide-y-[4px] lg:divide-y-0 lg:divide-x-[4px] divide-black">
                    {/* Column 1: Identity */}
                    <div className="pt-16 pb-8 px-8 flex flex-col justify-center bg-white">
                        <h3 className="text-xl md:text-2xl font-black mb-3 uppercase tracking-tighter leading-none">{pkg.title}</h3>
                        <p className="text-sm text-gray-600 font-medium leading-relaxed">{pkg.tagline}</p>
                    </div>

                    {/* Column 2: Investment */}
                    <div className="p-8 flex flex-col justify-center bg-[#F8F8F8]">
                        <div className="flex flex-wrap items-baseline gap-x-1.5 mb-1">
                            {price.prefix && <span className="text-sm font-bold text-gray-500">{price.prefix}</span>}
                            <span className="text-3xl font-black text-[#5C82A3] tracking-tighter">{price.amount}</span>
                            {price.suffix && <span className="text-sm font-bold text-gray-500">{price.suffix}</span>}
                        </div>
                        <div className="text-xs font-black text-[#41698C] tracking-tight">{pkg.priceNote}</div>
                        {pkg.pricingBreakdown.optionalAddons.map((addon) => (
                            <div key={addon.slug} className="mt-3 text-[11px] font-bold text-gray-600 leading-snug">
                                + {addon.title}: {addon.price}
                            </div>
                        ))}
                    </div>

                    {/* Column 3: Key inclusions */}
                    <div className="p-8 flex flex-col justify-center bg-white">
                        <ul className="space-y-2">
                            {shown.map((item) => (
                                <li key={item.title} className="flex items-start gap-3">
                                    <span className="w-4 h-4 mt-0.5 rounded-md bg-black text-white flex items-center justify-center shrink-0 border-2 border-black" aria-hidden="true">
                                        <Check className="w-2.5 h-2.5" />
                                    </span>
                                    <span className="text-xs font-black text-gray-700 uppercase tracking-tight leading-snug">{item.title}</span>
                                </li>
                            ))}
                        </ul>
                        {more > 0 && (
                            <div className="mt-3 pl-7 text-[11px] font-bold text-gray-500">+ {more} more {more === 1 ? "inclusion" : "inclusions"}</div>
                        )}
                    </div>

                    {/* Column 4: Action */}
                    <div className="p-8 flex items-center justify-center bg-[#F8F8F8]">
                        <Link href={`/packages/${pkg.slug}`} className="w-full" aria-label={`View details: ${pkg.title}`}>
                            <div className="relative group/btn">
                                <div className="absolute inset-0 bg-black rounded-2xl translate-x-1.5 translate-y-1.5 group-hover/btn:translate-x-3 group-hover/btn:translate-y-3 transition-transform"></div>
                                <span className="relative w-full bg-white text-black rounded-2xl py-4 text-xs font-black uppercase tracking-widest border-[3px] border-black transition-transform group-hover/btn:-translate-x-1 group-hover/btn:-translate-y-1 flex items-center justify-center gap-3">
                                    View Details
                                    <ArrowRight className="w-4 h-4" />
                                </span>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

function SectionHeading({ number, title, accent, intro, id }: { number?: number; title: string; accent: string; intro?: string; id: string }) {
    return (
        <div className="mb-10">
            <h2 id={`${id}-heading`} className="flex items-center gap-4 text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9]">
                {number !== undefined && (
                    <span className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full bg-black text-white text-lg md:text-xl flex items-center justify-center border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(92,130,163,1)]" aria-hidden="true">
                        {number}
                    </span>
                )}
                <span>
                    {title} <span className="text-[#5C82A3]">{accent}</span>
                </span>
            </h2>
            {intro && <p className="mt-4 text-gray-600 font-medium text-base md:text-lg max-w-3xl">{intro}</p>}
        </div>
    )
}

export function PackagesClient() {
    return (
        <>
            <main className="min-h-screen bg-[#F5F5F5] pt-32 relative overflow-hidden selection:bg-[#5C82A3] selection:text-white">
                {/* Noise & Texture Overlay */}
                <div className="fixed inset-0 pointer-events-none opacity-[0.015] z-[9999] bg-noise"></div>

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#5C82A3]/5 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FFE66D]/5 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Header */}
                    <div className="max-w-4xl mx-auto mb-14 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 border-2 border-black"
                        >
                            <Zap className="w-3 h-3 text-[#FFE66D]" />
                            Packages &amp; Pricing
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-[0.85] uppercase"
                        >
                            TECHNOLOGY PACKAGES <br />
                            <span className="text-[#5C82A3] relative">
                                BUILT FOR BUSINESS
                                <svg className="absolute -bottom-2 left-0 w-full h-4 text-black opacity-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="6" />
                                </svg>
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-600 font-bold text-base md:text-lg max-w-2xl mx-auto leading-snug"
                        >
                            Simple, clear packages to get your business online and growing. Every package lists its inclusions in writing, so you know exactly what you are investing in.
                        </motion.p>

                        <nav aria-label="Pricing sections" className="mt-8 flex flex-wrap justify-center gap-2">
                            {sectionLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="px-4 py-2 bg-white border-2 border-black rounded-full text-[11px] font-black uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFE66D] transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Packages, grouped as in the pricing sheet */}
                    {packageGroups.map((group) => (
                        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="max-w-6xl mx-auto mb-24 scroll-mt-28">
                            <SectionHeading id={group.id} number={group.number} title={group.title} accent={group.accent} intro={group.intro} />
                            <div className="space-y-12">
                                {group.items.map((pkg, index) => (
                                    <PackageRow key={pkg.slug} pkg={pkg} index={index} />
                                ))}
                            </div>
                        </section>
                    ))}

                    {/* WhatsApp AI plans */}
                    <div className="max-w-6xl mx-auto mb-28">
                        <WhatsAppAiPlans />
                    </div>

                    {/* Individual services */}
                    <section id="individual-services" aria-labelledby="individual-services-heading" className="max-w-6xl mx-auto mb-24 scroll-mt-28">
                        <SectionHeading id="individual-services" number={3} title="Individual" accent="Services" intro="Need just one thing? These services are available on their own." />

                        <div className="relative">
                            <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-2 translate-y-2"></div>
                            <div className="relative bg-white border-[4px] border-black rounded-[2rem] overflow-hidden">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-black text-white">
                                            <th scope="col" className="px-4 md:px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Service</th>
                                            <th scope="col" className="px-4 md:px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-right">Investment</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y-2 divide-black/10">
                                        {individualServices.map((service) => (
                                            <tr key={service.name}>
                                                <th scope="row" className="px-4 md:px-6 py-5 align-top font-normal">
                                                    {service.href.startsWith("#") ? (
                                                        <a href={service.href} className="block font-black text-sm md:text-base uppercase tracking-tight leading-tight hover:text-[#41698C]">{service.name}</a>
                                                    ) : (
                                                        <Link href={service.href} className="block font-black text-sm md:text-base uppercase tracking-tight leading-tight hover:text-[#41698C]">{service.name}</Link>
                                                    )}
                                                    <p className="mt-1 text-xs md:text-sm text-gray-600 font-medium leading-snug max-w-xl">{service.description}</p>
                                                </th>
                                                <td className="px-4 md:px-6 py-5 align-top text-right">
                                                    <div className="font-black text-lg md:text-xl text-black tracking-tight whitespace-nowrap">{service.price}</div>
                                                    <div className="mt-0.5 text-[11px] font-bold text-gray-500 leading-snug">{service.billing}</div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* Which one is right for me? */}
                    <section aria-labelledby="chooser-heading" className="max-w-6xl mx-auto mb-24">
                        <SectionHeading id="chooser" title="Which One Is" accent="Right for Me?" />
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {chooser.map((item) => (
                                <div key={item.quote} className="bg-white border-[3px] border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                    <p className="font-black text-base leading-snug mb-3">&ldquo;{item.quote}&rdquo;</p>
                                    <p className="text-sm font-medium text-gray-700 leading-relaxed">
                                        <ArrowRight className="inline w-4 h-4 mr-1 -mt-0.5 text-[#41698C]" aria-hidden="true" />
                                        {item.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Terms */}
                    <section aria-labelledby="terms-heading" className="max-w-6xl mx-auto mb-16">
                        <h2 id="terms-heading" className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">
                            Good to <span className="text-[#5C82A3]">know</span>
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {pricingNotes.map((note) => (
                                <div key={note.title} className="bg-white border-[3px] border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                    <h3 className="font-black text-xs uppercase tracking-widest mb-2">{note.title}</h3>
                                    <p className="text-sm font-medium text-gray-600 leading-snug">{note.text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Free business audit */}
                    <section aria-labelledby="audit-heading" className="max-w-6xl mx-auto mb-24">
                        <div className="relative">
                            <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-2 translate-y-2"></div>
                            <div className="relative bg-[#5C82A3] text-white border-[4px] border-black rounded-[2rem] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 id="audit-heading" className="text-3xl md:text-4xl font-black tracking-tighter leading-tight">
                                        Not sure where to start? Get a free business audit.
                                    </h2>
                                    <p className="mt-3 text-white/90 font-medium text-base md:text-lg">
                                        We visit or call, understand your business, and suggest only what you need.
                                    </p>
                                    <p className="mt-2 text-white/80 text-sm font-medium">{siteConfig.workingHoursShort}</p>
                                </div>
                                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                                    <a
                                        href={whatsappLink(whatsappMessages.businessAudit)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 bg-[#FFE66D] text-black px-7 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none transition-all whitespace-nowrap"
                                    >
                                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                        Get a free audit
                                    </a>
                                    <a
                                        href={siteConfig.phoneHref}
                                        className="inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest hover:bg-[#F5F5F5] transition-colors whitespace-nowrap"
                                    >
                                        <Phone className="w-4 h-4" aria-hidden="true" />
                                        {siteConfig.phoneDisplay}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Trust Indicators */}
                    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
                        {[
                            { icon: FileText, text: "Written Scope" },
                            { icon: ReceiptText, text: "Clear Pricing" },
                            { icon: GraduationCap, text: "Guidance & Training" },
                            { icon: Wrench, text: "Ongoing Support" },
                        ].map((item) => (
                            <div key={item.text} className="flex items-center gap-3 justify-center md:justify-start text-black/70">
                                <item.icon className="w-5 h-5" aria-hidden="true" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}
