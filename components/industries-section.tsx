"use client"

import { motion } from "framer-motion"
import { HeartPulse, Building2, ShoppingBag, Briefcase, TrendingUp, ArrowUpRight } from "lucide-react"
import { whatsappLink, whatsappMessages } from "@/lib/site-config"

const industries = [
  {
    title: "Healthcare & Clinics",
    description:
      "Websites, appointment enquiries and WhatsApp automation.",
    icon: HeartPulse,
  },
  {
    title: "Construction & Real Estate",
    description:
      "Project showcases, enquiry capture and CRM.",
    icon: Building2,
  },
  {
    title: "Retail & E-commerce",
    description:
      "Online stores, billing and inventory.",
    icon: ShoppingBag,
  },
  {
    title: "Professional Services",
    description:
      "Websites, personal branding and enquiry handling.",
    icon: Briefcase,
  },
  {
    title: "Growing Businesses",
    description:
      "Custom CRM, ERP and automation as you scale.",
    icon: TrendingUp,
  },
]

export function IndustriesSection() {
  return (
    <section id="industries" className="py-24 bg-[#F5F5F5] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1.5 bg-[#5C82A3] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black"
            >
              Industries We Serve
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-[0.9]"
            >
              BUILT AROUND <br />
              <span className="text-[#5C82A3]">HOW YOUR INDUSTRY WORKS.</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {industries.map((industry, index) => {
              const Icon = industry.icon
              return (
                <motion.a
                  key={industry.title}
                  href={whatsappLink(whatsappMessages.industry(industry.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className={`group relative ${index === industries.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
                >
                  <div className="absolute inset-0 bg-black rounded-2xl translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                  <div className="relative h-full bg-white border-[3px] border-black rounded-2xl p-4 md:p-5 flex flex-col transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#FFE66D] border-[3px] border-black flex items-center justify-center">
                        <Icon className="w-5 h-5 text-black" aria-hidden="true" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-black/40 group-hover:text-black transition-colors" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm md:text-base font-black mb-1 uppercase tracking-tight leading-tight">{industry.title}</h3>
                    <p className="text-gray-600 font-medium text-xs md:text-sm leading-snug">{industry.description}</p>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
