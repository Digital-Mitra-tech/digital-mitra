"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { whatsappLink, whatsappMessages } from "@/lib/site-config"

const flow = ["Website", "WhatsApp", "CRM", "Lead Dashboard"]

export function AutomationSection() {
  return (
    <section id="business-automation" className="py-24 md:py-32 bg-[#0D0D0D] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#5C82A3]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
          {/* Positioning */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center px-3 py-1.5 bg-[#FFE66D] text-black rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-white">
              Business Automation System
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95]">
              TURN YOUR BUSINESS INTO A <span className="text-[#5C82A3]">SMARTER, CONNECTED SYSTEM.</span>
            </h2>

            <div className="space-y-4 text-gray-300 text-base md:text-lg font-bold leading-snug max-w-2xl">
              <p>
                Your website, WhatsApp, customer records and lead tracking connected in one system, with staff training and ongoing support.
              </p>
            </div>

            {/* How it connects */}
            <div className="flex flex-wrap items-center gap-1.5 md:gap-2" aria-label="How the system connects">
              {flow.map((step, i) => (
                <div key={step} className="flex items-center gap-1.5 md:gap-2">
                  <span className="px-2 md:px-3 py-1.5 md:py-2 bg-white/5 border-2 border-white/20 rounded-lg text-[10px] md:text-[11px] font-black uppercase tracking-wide md:tracking-widest whitespace-nowrap">
                    {step}
                  </span>
                  {i < flow.length - 1 && <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-[#FFE66D]" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Investment card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#5C82A3] rounded-[2rem] translate-x-3 translate-y-3"></div>
            <div className="relative bg-white text-black border-[4px] border-black rounded-[2rem] overflow-hidden">
              <div className="bg-black text-white px-8 py-5 border-b-[4px] border-black">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFE66D]">Investment</p>
                <p className="text-lg font-black uppercase tracking-tight">Business Automation System</p>
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-end justify-between gap-4 pb-4 border-b-2 border-black/10">
                    <div>
                      <div className="text-4xl font-black tracking-tighter text-[#5C82A3]">₹49,999</div>
                      <div className="text-[11px] font-black uppercase tracking-widest text-gray-500">One-time setup</div>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-3xl font-black tracking-tighter">
                        ₹9,999<span className="text-base text-gray-500">/month</span>
                      </div>
                      <div className="text-[11px] font-black uppercase tracking-widest text-gray-500">Maintenance &amp; support</div>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-bold text-gray-500 leading-snug">
                  GST extra. WhatsApp message charges and ad budgets are billed separately.
                </p>

                <div className="space-y-3">
                  <a
                    href={whatsappLink(whatsappMessages.automationDemo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-black text-white py-4 px-4 md:px-6 rounded-xl border-[3px] border-black font-black text-xs md:text-sm uppercase tracking-wider md:tracking-widest whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(92,130,163,1)] hover:translate-y-0.5 hover:shadow-none transition-all"
                  >
                    Request a Personalised Demo
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/packages/business-automation-system"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white text-black py-4 px-6 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest hover:bg-[#F5F5F5] transition-colors"
                  >
                    See What&apos;s Included
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
