"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { publishedTestimonials } from "@/lib/testimonials"

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

/**
 * Renders only genuine, client-approved testimonials from lib/testimonials.ts.
 * Returns nothing while none are published.
 */
export function TestimonialsSection() {
  if (publishedTestimonials.length === 0) return null

  return (
    <section id="testimonials" className="py-24 bg-[#F5F5F5] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1.5 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black"
            >
              Client Feedback
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-[0.9]"
            >
              WHAT OUR <br />
              <span className="text-[#5C82A3]">CLIENTS SAY.</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publishedTestimonials.map((testimonial, idx) => {
              const role = [testimonial.designation, testimonial.company].filter(Boolean).join(", ")
              return (
                <motion.figure
                  key={`${testimonial.name}-${idx}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-1.5 translate-y-1.5"></div>

                  <div className="relative h-full bg-white border-[3px] border-black rounded-[2rem] p-8 flex flex-col">
                    <div className="mb-6 w-10 h-10 bg-[#FFE66D] border-2 border-black rounded-lg flex items-center justify-center" aria-hidden="true">
                      <span className="text-2xl font-black">&ldquo;</span>
                    </div>

                    <blockquote className="text-gray-700 font-bold text-base leading-snug mb-8 flex-grow">
                      {testimonial.quote}
                    </blockquote>

                    <figcaption className="flex items-center gap-4 mt-auto pt-6 border-t-2 border-black/5">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-black shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-[#5C82A3] text-white flex items-center justify-center font-black text-sm">
                        {testimonial.photo ? (
                          <Image
                            src={testimonial.photo}
                            alt={testimonial.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span aria-hidden="true">{initials(testimonial.name)}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-black text-sm uppercase tracking-tight">{testimonial.name}</div>
                        {role && <div className="text-gray-500 font-bold text-xs">{role}</div>}
                      </div>
                    </figcaption>
                  </div>
                </motion.figure>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
