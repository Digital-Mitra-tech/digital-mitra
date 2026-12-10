"use client"

import { CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import { homepagePackages, splitPrice } from "@/lib/data"
import { motion } from "framer-motion"

export function ServicesSection() {
  return (
    <section id="packages" className="py-24 bg-[#F5F5F5] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1.5 bg-[#5C82A3] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black"
            >
              Packages &amp; Pricing
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-[0.9]"
            >
              CLEAR SCOPE. <span className="bg-black text-white px-3 py-1 inline-block">TRANSPARENT PRICING.</span>
            </motion.h2>
            <p className="text-gray-600 font-bold text-base md:text-lg max-w-2xl mx-auto leading-snug">
              Every package lists its inclusions in writing. Need something different? We&apos;ll quote a custom solution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
            {homepagePackages.map((service, index) => {
              const price = splitPrice(service.price)
              return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-full"
              >
                {/* Offset Background */}
                <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform"></div>
                
                <div className={`relative h-full bg-white border-[3px] border-black rounded-[2rem] flex flex-col overflow-hidden transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 ${service.popular ? "ring-4 ring-[#5C82A3]/30" : ""}`}>
                  {service.popular && (
                    <div className="bg-black text-white text-center py-2 text-[10px] font-black tracking-widest uppercase border-b-[3px] border-black">
                      Most Popular
                    </div>
                  )}

                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-xl font-black mb-1 uppercase tracking-tight">{service.title}</h3>
                    <div className="flex flex-wrap items-baseline gap-x-1.5">
                      {price.prefix && <span className="text-sm font-bold text-gray-500">{price.prefix}</span>}
                      <span className="text-3xl font-black text-[#5C82A3] tracking-tighter">{price.amount}</span>
                      {price.suffix && <span className="text-sm font-bold text-gray-500">{price.suffix}</span>}
                    </div>
                    <div className="text-xs font-black text-[#41698C] mb-4">{service.priceNote}</div>
                    <p className="text-gray-600 font-medium text-sm mb-8 leading-relaxed">{service.tagline}</p>

                    <div className="space-y-3 mb-8 flex-1">
                      {service.features.slice(0, 4).map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-5 h-5 rounded-md bg-[#F5F5F5] border-2 border-black flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle2 className="w-3 h-3 text-black" />
                          </div>
                          <span className="text-[11px] text-gray-700 font-black uppercase tracking-tight leading-tight">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link href={`/packages/${service.slug}`} className="relative group/btn mt-auto block">
                      <div className="absolute inset-0 bg-black rounded-xl translate-x-1 translate-y-1 group-hover/btn:translate-x-2 group-hover/btn:translate-y-2 transition-transform"></div>
                      <span
                        className={`relative w-full py-6 text-lg font-black rounded-xl border-[3px] border-black transition-transform group-hover/btn:-translate-x-0.5 group-hover/btn:-translate-y-0.5 flex items-center justify-center cursor-pointer ${service.popular ? "bg-[#5C82A3] text-white hover:bg-[#5C82A3]" : "bg-white text-black hover:bg-white"}`}
                      >
                        VIEW DETAILS
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
              )
            })}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              See all packages, WhatsApp AI plans &amp; services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}

