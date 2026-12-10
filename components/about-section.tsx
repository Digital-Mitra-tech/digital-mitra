"use client"

import { User, Check, MessageSquare } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useContact } from "@/context/contact-context"
import { motion } from "framer-motion"

export function AboutSection() {
  const { openContactPopup } = useContact()

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="hidden lg:flex justify-center lg:order-1"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Layered Offsets */}
              <div className="absolute inset-0 bg-[#5C82A3] rounded-full translate-x-3 translate-y-3 border-[4px] border-black"></div>
              <div className="absolute inset-0 bg-[#FF6B6B] border-[4px] border-black rounded-full shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <Image 
                  src="/images/about-me.svg" 
                  alt="Digital Mitra team illustration" 
                  fill 
                  className="object-cover p-8"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-1 lg:order-2"
          >
            <div>
              <div className="inline-flex items-center px-3 py-1.5 bg-[#5C82A3] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black">
                Who We Are
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tighter leading-[0.9]">
                MORE THAN A DIGITAL AGENCY. <br />
                <span className="text-[#5C82A3]">YOUR TECHNOLOGY PARTNER.</span>
              </h2>

              <div className="space-y-4 text-gray-700 text-base md:text-lg font-bold leading-snug">
                <p>
                  From your first website to CRM and WhatsApp automation, we build technology around how your business works, and stay with you after launch.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { title: "Business First, Technology Second", desc: "We understand your work first, then recommend what fits.", color: "#5C82A3" },
                { title: "Long-term Partnership", desc: "Training, maintenance and support after launch.", color: "#000000" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-5 bg-[#F5F5F5] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center border-2 border-black shrink-0 text-white" style={{ backgroundColor: item.color }}>
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg uppercase tracking-tight">{item.title}</h3>
                    <p className="text-gray-600 font-bold text-sm leading-tight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="relative group w-full sm:w-fit">
                <div className="absolute inset-0 bg-black rounded-xl translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                <button
                  onClick={openContactPopup}
                  className="relative w-full bg-black text-white hover:bg-black h-auto py-5 px-8 text-base font-black rounded-xl border-[3px] border-black transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 flex items-center justify-center appearance-none cursor-pointer uppercase"
                >
                  <MessageSquare className="w-5 h-5 mr-3" />
                  Talk to Our Team
                </button>
              </div>
              <Link href="/about" className="relative group w-full sm:w-fit">
                <div className="absolute inset-0 bg-black rounded-xl translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                <div className="relative bg-white text-black py-5 px-8 text-base font-black rounded-xl border-[3px] border-black transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 flex items-center justify-center uppercase">
                  <User className="w-5 h-5 mr-3" />
                  About Digital Mitra
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

