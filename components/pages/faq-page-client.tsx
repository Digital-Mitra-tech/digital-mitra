"use client"

import { motion } from "framer-motion"
import { FaqList } from "@/components/faq-list"
import { siteConfig, whatsappLink, whatsappMessages } from "@/lib/site-config"
import { Footer } from "@/components/footer"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"
import { useContact } from "@/context/contact-context"

interface Faq {
  question: string
  answer: string
}

export function FaqPageClient({ faqs }: { faqs: Faq[] }) {
  const { openContactPopup } = useContact()

  return (
    <main className="min-h-screen bg-[#F5F5F5]">
      <div className="pt-24 md:pt-32">
        <div className="container mx-auto px-4 pb-24">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <Breadcrumbs items={[{ label: "FAQ" }]} />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center px-4 py-2 bg-black text-white rounded-full text-xs font-black uppercase tracking-widest mb-6 border-2 border-black">
                Got Questions?
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6 uppercase">
                FREQUENTLY <br />
                <span className="text-[#5C82A3]">ASKED.</span>
              </h1>
              <p className="text-gray-500 font-bold text-base max-w-xl mx-auto leading-snug">
                Everything you need to know about working with Digital Mitra. Can&apos;t find your answer?{" "}
                <button
                  onClick={openContactPopup}
                  className="text-[#5C82A3] underline underline-offset-2 hover:text-black transition-colors font-black"
                >
                  Just ask us.
                </button>
              </p>
            </motion.div>

            {/* Accordion */}
            <FaqList faqs={faqs} groupName="faq-page" />

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 relative group"
            >
              <div className="absolute inset-0 bg-black rounded-[2.5rem] translate-x-2 translate-y-2" />
              <div className="relative bg-[#FFE66D] border-[4px] border-black rounded-[2.5rem] p-10 md:p-14 text-center group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
                <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter uppercase">
                  Still have questions?
                </h2>
                <p className="text-gray-700 font-bold mb-8 max-w-md mx-auto text-sm leading-snug">
                  Our team is happy to walk you through anything. Reach us on WhatsApp or through the consultation form ({siteConfig.workingHours}).
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={openContactPopup}
                    className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-xl border-[3px] border-black font-black text-sm uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    Book a Free Consultation
                  </button>
                  <a
                    href={whatsappLink(whatsappMessages.consultation)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl border-[3px] border-black font-black text-sm uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    Talk to Our Team
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
