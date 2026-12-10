"use client"

import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { portfolioProjects } from "@/lib/portfolio-data"

/** Real, completed projects highlighted on the homepage (slugs from lib/portfolio-data.ts). */
const FEATURED_SLUGS = [
  "mazaya-dental-center",
  "map-my-property",
  "nilaa-trends",
]

const featuredProjects = FEATURED_SLUGS
  .map((slug) => portfolioProjects.find((p) => p.slug === slug))
  .filter((p): p is (typeof portfolioProjects)[number] => Boolean(p))

const screenshotUrl = (url: string) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=800`

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1.5 bg-[#FFE66D] text-black rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black"
            >
              Our Work
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-[0.9]"
            >
              PROJECTS WE HAVE <br />
              <span className="text-[#5C82A3]">DELIVERED.</span>
            </motion.h2>
            <p className="text-gray-600 font-bold text-base md:text-lg max-w-2xl mx-auto leading-snug">
              Live websites and platforms we have built for clinics, real estate, retail and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-1.5 translate-y-1.5 group-hover:translate-x-2.5 group-hover:translate-y-2.5 transition-transform"></div>

                <div className="relative h-full flex flex-col bg-white border-[3px] border-black rounded-[2rem] overflow-hidden group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 border-b-[3px] border-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={screenshotUrl(project.url)}
                      alt={`Screenshot of the ${project.title} website`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-[#5C82A3] text-white text-[10px] font-black uppercase tracking-widest rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                      {project.services.slice(0, 2).join(" · ")}
                    </div>
                    <h3 className="text-xl font-black mb-2 uppercase tracking-tight">{project.title}</h3>
                    <p className="text-sm text-slate-600 font-bold leading-snug mb-6 flex-1">{project.description}</p>

                    <div className="flex items-center justify-between gap-3 mt-auto">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest text-[#0B0B0B] hover:text-[#5C82A3] hover:gap-3 transition-all"
                      >
                        Project Details
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 bg-[#F5F5F5] border-2 border-black rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
                        aria-label={`Visit the live ${project.title} website`}
                      >
                        Live Site
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/portfolio" className="relative group">
              <div className="absolute inset-0 bg-black rounded-xl translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
              <div className="relative bg-black text-white px-10 py-5 rounded-xl font-black uppercase tracking-widest text-xs border-[3px] border-black transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 flex items-center gap-3">
                View Full Portfolio
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
