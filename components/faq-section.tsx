"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { FaqList } from "@/components/faq-list"
import { homeFaqs } from "@/lib/faqs"

export function FaqSection() {
    return (
        <section id="faq" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center px-3 py-1.5 bg-[#5C82A3] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black"
                        >
                            Got Questions?
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-[0.9]"
                        >
                            FREQUENTLY ASKED <br />
                            <span className="text-[#5C82A3]">QUESTIONS.</span>
                        </motion.h2>
                    </div>

                    <FaqList faqs={homeFaqs} groupName="home-faq" />

                    <div className="mt-10 text-center">
                        <Link
                            href="/faq"
                            className="inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest text-[#0B0B0B] hover:text-[#5C82A3] hover:gap-3 transition-all"
                        >
                            View all FAQs
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
