"use client"

import Image from "next/image"
import { User, CheckCircle, Target, Heart, Zap, Shield, Search, Lightbulb, Code2, Rocket, ArrowRight, Sparkles, Globe, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { useContact } from "@/context/contact-context"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { siteConfig, whatsappLink, whatsappMessages } from "@/lib/site-config"

export function AboutClient() {
    const { openContactPopup } = useContact()
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const titleRotate = useTransform(scrollYProgress, [0, 0.2], [0, -5])
    const titleScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9])

    return (
        <main ref={containerRef} className="min-h-screen bg-[#F5F5F5] text-[#0D0D0D] selection:bg-[#5C82A3] selection:text-white overflow-x-hidden">
            {/* Noise Texture Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-[9999] bg-noise"></div>

            {/* Floating Decor */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-[#5C82A3]/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-[#FFE66D]/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="relative z-10">
                {/* HERO SECTION - Refined Editorial Style */}
                <section className="pt-24 pb-16 md:pt-36 md:pb-24 px-4">
                    <div className="container mx-auto">
                        <div className="max-w-7xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-8 border-2 border-black"
                            >
                                <Sparkles className="w-2.5 h-2.5 text-[#FFE66D]" />
                                About Digital Mitra
                            </motion.div>
                            
                            <motion.div style={{ rotate: titleRotate, scale: titleScale }}>
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 leading-[0.9] tracking-tighter uppercase">
                                    Building Digital <br />
                                    <span className="text-white bg-black px-3 py-1 inline-block my-1 border-[4px] border-black shadow-[8px_8px_0px_0px_#5C82A3]">Solutions</span> <br />
                                    Around Real Business Needs.
                                </h1>
                            </motion.div>

                            <div className="grid lg:grid-cols-[1fr_350px] gap-10 items-end">
                                <motion.p 
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-lg md:text-2xl text-gray-700 font-bold leading-tight max-w-2xl"
                                >
                                    We help businesses solve everyday problems with technology: websites, custom software and automation, built around how you work.
                                </motion.p>
                                
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4, type: "spring" }}
                                    className="bg-[#FFE66D] border-[3px] border-black p-6 rounded-[2rem] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-3 hidden lg:block"
                                >
                                    <div className="text-xl font-black mb-1 leading-tight">{siteConfig.positioning}</div>
                                    <div className="text-[9px] font-black uppercase tracking-widest text-black/60">{siteConfig.tagline}</div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* THE MANIFESTO */}
                <section className="py-20 md:py-32 px-4 bg-white border-y-[3px] border-black overflow-hidden">
                    <div className="container mx-auto">
                        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative hidden lg:block">
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="relative z-10 border-[5px] border-black rounded-[2.5rem] overflow-hidden aspect-[4/5] bg-gray-100 group"
                                >
                                    <Image src="/images/about-me.svg" alt="Digital Mitra illustration" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                    <div className="absolute inset-0 bg-[#5C82A3]/20 mix-blend-multiply"></div>
                                </motion.div>
                                
                                <motion.div 
                                    initial={{ x: 30, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="absolute -right-6 top-16 bg-black text-white p-4 rounded-2xl border-[3px] border-[#FFE66D] z-20 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.5)] rotate-12"
                                >
                                    <Target className="w-6 h-6 mb-1" />
                                    <div className="font-black text-sm uppercase">MISSION-DRIVEN</div>
                                </motion.div>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9]">
                                        OUR <span className="text-[#5C82A3]">APPROACH</span>
                                    </h2>
                                    <div className="w-16 h-1.5 bg-black"></div>
                                </div>
                                
                                <p className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                                    We believe technology should make business <span className="bg-[#FFE66D] px-2 border-b-[3px] border-black">simpler, smarter and more efficient</span>.
                                </p>
                                
                                <p className="text-base text-gray-600 font-bold leading-relaxed">
                                    We learn how your business works, build what fits, then train your team and stay on to support it.
                                </p>

                                <div className="flex flex-wrap gap-3 pt-2">
                                    {[
                                        { label: "Transparent Pricing", color: "bg-black text-white" },
                                        { label: "Written Scope", color: "bg-[#FFE66D]" },
                                        { label: "Long-term Support", color: "bg-[#5C82A3]" }
                                    ].map((tag, i) => (
                                        <div key={i} className={`${tag.color} border-[2px] border-black px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}>
                                            {tag.label}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CORE VALUES - Bento Grid Style */}
                <section className="py-20 md:py-32 px-4">
                    <div className="container mx-auto">
                        <div className="max-w-7xl mx-auto">
                            <div className="mb-16">
                                <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-3">Core Values</h2>
                                <p className="text-lg text-gray-500 font-bold uppercase tracking-widest">The DNA of Digital Mitra</p>
                            </div>

                            <div className="grid md:grid-cols-12 gap-6">
                                <motion.div 
                                    whileHover={{ y: -5 }}
                                    className="md:col-span-8 bg-black text-white p-10 rounded-[2.5rem] border-[3px] border-black shadow-[10px_10px_0px_0px_#5C82A3] relative overflow-hidden group"
                                >
                                    <div className="relative z-10">
                                        <div className="w-14 h-14 bg-[#FFE66D] rounded-xl flex items-center justify-center border-[3px] border-black mb-6 group-hover:rotate-12 transition-transform">
                                            <Shield className="w-7 h-7 text-black" />
                                        </div>
                                        <h3 className="text-3xl md:text-4xl font-black mb-4 uppercase">Trust</h3>
                                        <p className="text-lg text-gray-400 font-bold max-w-xl leading-relaxed">
                                            Clear scope, clear pricing, plain language.
                                        </p>
                                    </div>
                                    <div className="absolute bottom-[-5%] right-[-2%] text-[150px] font-black text-white/5 select-none pointer-events-none">01</div>
                                </motion.div>

                                <motion.div 
                                    whileHover={{ y: -5 }}
                                    className="md:col-span-4 bg-white p-8 rounded-[2.5rem] border-[3px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between"
                                >
                                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center border-[3px] border-black mb-6">
                                        <Zap className="w-7 h-7 text-black" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black mb-3 uppercase">Practical Delivery</h3>
                                        <p className="text-sm font-bold text-black/70 leading-snug">
                                            Defined timelines, with progress you can see.
                                        </p>
                                    </div>
                                </motion.div>

                                <motion.div 
                                    whileHover={{ y: -5 }}
                                    className="md:col-span-5 bg-[#5C82A3] p-8 rounded-[2.5rem] border-[3px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] text-white"
                                >
                                    <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center border-[3px] border-white mb-6">
                                        <Cpu className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-black mb-3 uppercase">Built to Scale</h3>
                                    <p className="text-sm font-bold opacity-90 leading-snug">
                                        From your first website to custom software, systems that grow with you.
                                    </p>
                                </motion.div>

                                <motion.div 
                                    whileHover={{ y: -5 }}
                                    className="md:col-span-7 bg-white p-10 rounded-[2.5rem] border-[3px] border-black shadow-[10px_10px_0px_0px_#5C82A3] flex items-center gap-6"
                                >
                                    <div className="hidden sm:flex w-20 h-20 bg-[#F5F5F5] rounded-full border-[3px] border-black items-center justify-center shrink-0">
                                        <Heart className="w-8 h-8 text-[#5C82A3] fill-[#5C82A3]" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black mb-2 uppercase">Empathy-Led Design</h3>
                                        <p className="text-gray-600 font-bold leading-tight text-sm">
                                            Built for the people who use it every day.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* THE PROCESS - Vertical Editorial Timeline */}
                <section className="py-20 md:py-32 px-4 bg-[#0D0D0D] text-white">
                    <div className="container mx-auto">
                        <div className="max-w-7xl mx-auto">
                            <div className="grid lg:grid-cols-2 gap-20">
                                <div className="lg:sticky lg:top-40 h-fit">
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFE66D] text-black rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-8 border-2 border-white"
                                    >
                                        <Rocket className="w-2.5 h-2.5" />
                                        The Workflow
                                    </motion.div>
                                    <h2 className="text-4xl md:text-6xl font-black uppercase leading-[0.9] mb-6">
                                        HOW WE <br />
                                        <span className="text-[#5C82A3]">WORK</span> <br />
                                        WITH YOU.
                                    </h2>
                                    <p className="text-lg text-gray-400 font-bold max-w-sm">
                                        A clear process from first conversation to long-term support.
                                    </p>
                                </div>

                                <div className="space-y-12 md:space-y-24">
                                    {[
                                        { step: "01", title: "Consultation", icon: Lightbulb, desc: "A free business audit: we visit or call and understand your business.", color: "border-white" },
                                        { step: "02", title: "Solution Plan", icon: Target, desc: "We suggest only what you need, with a written scope and price.", color: "border-[#FFE66D]" },
                                        { step: "03", title: "Build & Train", icon: Code2, desc: "We build and test it, then train your team.", color: "border-[#5C82A3]" },
                                        { step: "04", title: "Support & Improve", icon: Rocket, desc: "Maintenance, updates and support after launch, depending on your plan.", color: "border-white" }
                                    ].map((process, i) => (
                                        <motion.div 
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            className={`relative pl-16 border-l-[3px] ${process.color} pb-10`}
                                        >
                                            <div className={`absolute top-0 left-[-22px] w-10 h-10 bg-black border-[3px] ${process.color} rounded-full flex items-center justify-center z-10`}>
                                                <process.icon className="w-5 h-5 text-white" />
                                            </div>
                                            <div className="absolute left-[-80px] top-4 text-2xl font-black opacity-20 rotate-[-90deg] origin-right uppercase">
                                                {process.step}
                                            </div>
                                            <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-tighter">{process.title}</h3>
                                            <p className="text-lg text-gray-400 font-bold leading-relaxed max-w-lg">
                                                {process.desc}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FOUNDER & TEAM: renders only when real details are added in lib/site-config.ts */}
                {(siteConfig.founder.name || siteConfig.companyStory || siteConfig.team.length > 0) && (
                    <section className="py-20 md:py-32 px-4 bg-white border-b-[3px] border-black">
                        <div className="container mx-auto">
                            <div className="max-w-7xl mx-auto space-y-16">
                                {siteConfig.companyStory && (
                                    <div className="max-w-3xl">
                                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9] mb-6">
                                            Our <span className="text-[#5C82A3]">Story</span>
                                        </h2>
                                        <p className="text-lg text-gray-700 font-bold leading-relaxed whitespace-pre-line">{siteConfig.companyStory}</p>
                                    </div>
                                )}

                                {siteConfig.founder.name && (
                                    <div className="grid md:grid-cols-[280px_1fr] gap-10 items-center">
                                        {siteConfig.founder.photo && (
                                            <div className="relative aspect-square border-[4px] border-black rounded-[2rem] overflow-hidden shadow-[8px_8px_0px_0px_#5C82A3]">
                                                <Image src={siteConfig.founder.photo} alt={siteConfig.founder.name} fill className="object-cover" />
                                            </div>
                                        )}
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-[#5C82A3] mb-2">Founder</div>
                                            <h3 className="text-3xl font-black uppercase tracking-tight">{siteConfig.founder.name}</h3>
                                            {siteConfig.founder.designation && (
                                                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">{siteConfig.founder.designation}</p>
                                            )}
                                            {siteConfig.founder.introduction && (
                                                <p className="text-base text-gray-700 font-bold leading-relaxed">{siteConfig.founder.introduction}</p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {siteConfig.team.length > 0 && (
                                    <div>
                                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9] mb-10">
                                            Our <span className="text-[#5C82A3]">Team</span>
                                        </h2>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                            {siteConfig.team.map((member) => (
                                                <div key={member.name} className="space-y-3">
                                                    <div className="relative aspect-square border-[3px] border-black rounded-2xl overflow-hidden">
                                                        <Image src={member.photo} alt={member.name} fill className="object-cover" />
                                                    </div>
                                                    <div>
                                                        <div className="font-black uppercase tracking-tight">{member.name}</div>
                                                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{member.role}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                )}

                {/* CONTACT & NEXT STEP */}
                <section className="py-20 md:py-28 px-4">
                    <div className="container mx-auto">
                        <div className="max-w-7xl mx-auto relative">
                            <div className="absolute inset-0 bg-black rounded-[2.5rem] translate-x-2 translate-y-2"></div>
                            <div className="relative bg-white border-[4px] border-black rounded-[2.5rem] p-8 md:p-14 grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
                                <div>
                                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9] mb-4">
                                        Let&apos;s Discuss <span className="text-[#5C82A3]">Your Project</span>
                                    </h2>
                                    <p className="text-base md:text-lg text-gray-700 font-bold leading-snug mb-8 max-w-xl">
                                        Tell us what you want to achieve. We will understand your requirements and recommend an appropriate solution.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <button
                                            onClick={openContactPopup}
                                            className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(92,130,163,1)] hover:translate-y-0.5 hover:shadow-none transition-all"
                                        >
                                            Book a Free Consultation
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                        <a
                                            href={whatsappLink(whatsappMessages.consultation)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest hover:bg-[#F5F5F5] transition-colors"
                                        >
                                            Talk to Our Team
                                        </a>
                                    </div>
                                </div>

                                <dl className="space-y-5 bg-[#F5F5F5] border-[3px] border-black rounded-2xl p-6">
                                    <div>
                                        <dt className="text-[10px] font-black uppercase tracking-widest text-gray-500">Phone &amp; WhatsApp</dt>
                                        <dd><a href={siteConfig.phoneHref} className="font-black hover:text-[#5C82A3]">{siteConfig.phoneDisplay}</a></dd>
                                    </div>
                                    <div>
                                        <dt className="text-[10px] font-black uppercase tracking-widest text-gray-500">Working hours</dt>
                                        <dd className="font-black">{siteConfig.workingHours}</dd>
                                    </div>
                                    {siteConfig.email && (
                                        <div>
                                            <dt className="text-[10px] font-black uppercase tracking-widest text-gray-500">Email</dt>
                                            <dd><a href={`mailto:${siteConfig.email}`} className="font-black hover:text-[#5C82A3] break-all">{siteConfig.email}</a></dd>
                                        </div>
                                    )}
                                    {siteConfig.officeAddress && (
                                        <div>
                                            <dt className="text-[10px] font-black uppercase tracking-widest text-gray-500">Office</dt>
                                            <dd><address className="not-italic font-bold">{siteConfig.officeAddress}</address></dd>
                                        </div>
                                    )}
                                </dl>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
            <Footer />
        </main>
    )
}
