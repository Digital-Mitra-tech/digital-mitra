"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Globe, Code, Zap, Search, PenTool } from "lucide-react"

const solutions = [
  {
    title: "Website Design & Development",
    description:
      "Professional websites that build trust and bring in enquiries.",
    href: "/services/business-websites",
    icon: Globe,
    color: "#5C82A3",
  },
  {
    title: "Custom Software Development",
    description:
      "CRM, ERP, billing and inventory software built around your workflows.",
    href: "/services/custom-software-development",
    icon: Code,
    color: "#000000",
  },
  {
    title: "AI & Business Automation",
    description:
      "WhatsApp AI, CRM and automatic follow-ups, so no enquiry is missed.",
    href: "/services/business-automation",
    icon: Zap,
    color: "#FF6B6B",
  },
  {
    title: "Digital Marketing & SEO",
    description:
      "Get found on Google and social media by the right customers.",
    href: "/services/seo-local-search",
    icon: Search,
    color: "#5C82A3",
  },
  {
    title: "Branding & Personal Branding",
    description:
      "Logo, brand look and personal branding content.",
    href: "/services/brand-identity",
    icon: PenTool,
    color: "#000000",
  },
]

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-[#F5F5F5] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1.5 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black"
            >
              What We Do
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-[0.9]"
            >
              SOLUTIONS THAT MOVE <br />
              <span className="text-[#5C82A3]">YOUR BUSINESS FORWARD.</span>
            </motion.h2>
            <p className="text-gray-600 font-bold text-base md:text-lg max-w-2xl mx-auto leading-snug">
              We design, build and support the technology your business runs on.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-1.5 translate-y-1.5 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform"></div>
                  <Link
                    href={solution.href}
                    className="relative h-full bg-white border-[3px] border-black rounded-[2rem] p-8 flex flex-col transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 border-[3px] border-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                      style={{ backgroundColor: solution.color }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-black mb-3 uppercase tracking-tight">{solution.title}</h3>
                    <p className="text-gray-600 font-bold text-sm leading-snug mb-8 flex-1">{solution.description}</p>
                    <span className="inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest text-[#0B0B0B] group-hover:gap-3 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.div>
              )
            })}

            {/* Custom-solution card completes the grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: solutions.length * 0.06 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-1.5 translate-y-1.5"></div>
              <div className="relative h-full bg-[#FFE66D] border-[3px] border-black rounded-[2rem] p-8 flex flex-col">
                <h3 className="text-2xl font-black mb-3 uppercase tracking-tight leading-tight">Need something specific?</h3>
                <p className="text-black/80 font-bold text-sm leading-snug mb-8 flex-1">
                  Tell us how your business works. We&apos;ll recommend what fits.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest hover:translate-y-0.5 transition-transform"
                >
                  Explore All Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
