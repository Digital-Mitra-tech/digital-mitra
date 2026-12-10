"use client"

import { Check, Star, AlertTriangle, MessageCircle, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import {
  whatsappAiPlans,
  whatsappAiIntro,
  whatsappAiComparison,
  whatsappAiInvestment,
  whatsappAiNotes,
  type WhatsAppAiPlan,
} from "@/lib/whatsapp-ai-plans"
import { pricingTerms } from "@/lib/data"
import { whatsappLink, whatsappMessages } from "@/lib/site-config"

const shortNames = ["AI Agent", "Advanced AI", "AI + CRM"]

function PlanList({
  title,
  items,
  kind,
  dark,
}: {
  title: string
  items: string[]
  kind: "get" | "why" | "know"
  dark: boolean
}) {
  const Icon = kind === "get" ? Check : kind === "why" ? Star : AlertTriangle
  const iconColor =
    kind === "get" ? "text-green-600" : kind === "why" ? (dark ? "text-[#9DB8D1]" : "text-[#41698C]") : "text-amber-500"

  return (
    <div className={`pt-5 mt-5 border-t-2 border-dashed ${dark ? "border-white/15" : "border-black/10"}`}>
      <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-3 ${dark ? "text-gray-400" : "text-gray-500"}`}>
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm font-medium leading-snug">
            <Icon aria-hidden="true" className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PlanCard({ plan, index }: { plan: WhatsAppAiPlan; index: number }) {
  const dark = plan.level === 3

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative h-full"
    >
      <div className="absolute inset-0 bg-black rounded-[2rem] translate-x-2 translate-y-2" aria-hidden="true"></div>
      <div
        className={`relative h-full flex flex-col border-[3px] border-black rounded-[2rem] p-6 md:p-8 ${
          dark ? "bg-[#111111] text-white" : "bg-white text-black"
        } ${plan.recommended ? "ring-4 ring-[#5C82A3]/40" : ""}`}
      >
        {plan.recommended && (
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#5C82A3] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 border-black whitespace-nowrap">
            Recommended
          </span>
        )}

        <div className={`text-[10px] font-black uppercase tracking-[0.2em] ${dark ? "text-[#9DB8D1]" : "text-[#41698C]"}`}>
          Level {plan.level}
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mt-1">{plan.name}</h3>
        <p className={`text-sm font-medium mt-2 leading-snug ${dark ? "text-gray-300" : "text-gray-600"}`}>{plan.tagline}</p>

        <div className="mt-5 flex items-baseline gap-1.5 flex-wrap">
          {plan.pricePrefix && <span className={`text-sm font-bold ${dark ? "text-gray-300" : "text-gray-600"}`}>{plan.pricePrefix}</span>}
          <span className="text-4xl font-black tracking-tighter">{plan.price}</span>
          {plan.priceSuffix && <span className={`text-sm font-bold ${dark ? "text-gray-400" : "text-gray-500"}`}>{plan.priceSuffix}</span>}
        </div>
        <div className={`text-xs font-black mt-1 ${dark ? "text-[#9DB8D1]" : "text-[#41698C]"}`}>{plan.priceNote}</div>

        <PlanList title="What you get" items={plan.whatYouGet} kind="get" dark={dark} />
        <PlanList title="Why take it" items={plan.whyTakeIt} kind="why" dark={dark} />
        <PlanList title="Good to know" items={plan.goodToKnow} kind="know" dark={dark} />

        {plan.footnote && (
          <p className="mt-5 bg-[#FFF6DB] text-[#6B4E00] border-2 border-[#F2DFA6] rounded-xl p-3 text-xs font-medium leading-snug">
            {plan.footnote}
          </p>
        )}

        <a
          href={whatsappLink(whatsappMessages.whatsappAiDemo(`${plan.name} (Level ${plan.level})`))}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-auto pt-6 group/cta`}
        >
          <span
            className={`flex items-center justify-center gap-2 w-full rounded-xl border-[3px] py-3.5 text-xs font-black uppercase tracking-widest transition-transform group-hover/cta:-translate-y-0.5 ${
              dark
                ? "bg-[#FFE66D] text-black border-black"
                : plan.recommended
                  ? "bg-[#5C82A3] text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  : "bg-white text-black border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            }`}
          >
            Ask for a free demo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </a>
      </div>
    </motion.div>
  )
}

function CompareCell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <>
        <Check aria-hidden="true" className="w-4 h-4 mx-auto text-green-600" />
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-gray-400 font-bold">—</span>
        <span className="sr-only">Not included</span>
      </>
    )
  }
  return (
    <span className={`text-[11px] md:text-sm font-black ${value === "Basic" ? "text-gray-500" : "text-green-700"}`}>{value}</span>
  )
}

/** WhatsApp AI plans: three levels, a comparison table and the commercial notes. */
export function WhatsAppAiPlans({ className = "" }: { className?: string }) {
  return (
    <section id="whatsapp-ai" aria-labelledby="whatsapp-ai-heading" className={`scroll-mt-28 ${className}`}>
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#25D366] text-black rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-black">
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          WhatsApp AI Plans
        </div>
        <h2 id="whatsapp-ai-heading" className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9] mb-5">
          Never Miss a <span className="text-[#5C82A3]">Customer Enquiry</span> Again
        </h2>
        <p className="text-gray-600 font-medium text-base md:text-lg leading-relaxed">{whatsappAiIntro}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-10 lg:gap-8 items-stretch">
        {whatsappAiPlans.map((plan, index) => (
          <PlanCard key={plan.level} plan={plan} index={index} />
        ))}
      </div>

      {/* Compare at a glance */}
      <div className="mt-20">
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">
          Compare at a <span className="text-[#5C82A3]">glance</span>
        </h3>
        <div className="relative">
          <div className="absolute inset-0 bg-black rounded-[1.5rem] translate-x-2 translate-y-2" aria-hidden="true"></div>
          <div className="relative bg-white border-[3px] border-black rounded-[1.5rem] overflow-hidden">
            <table className="w-full text-left table-fixed">
              <thead>
                <tr className="bg-black text-white">
                  <th scope="col" className="w-[40%] md:w-[34%] px-3 md:px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">
                    Feature
                  </th>
                  {whatsappAiPlans.map((plan, i) => (
                    <th key={plan.level} scope="col" className="px-1.5 md:px-4 py-4 text-center text-[10px] md:text-xs font-black uppercase tracking-wider">
                      Level {plan.level}
                      <span className="hidden md:block mt-0.5 normal-case tracking-normal font-bold text-gray-300">{shortNames[i]}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black/10">
                {whatsappAiComparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-3 md:px-6 py-3.5 text-xs md:text-sm font-bold leading-snug">
                      {row.feature}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-1.5 md:px-4 py-3.5 text-center align-middle">
                        <CompareCell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-[#F5F5F5]">
                  <th scope="row" className="px-3 md:px-6 py-4 text-xs md:text-sm font-black uppercase tracking-tight">
                    Investment
                  </th>
                  {whatsappAiInvestment.map((value, i) => (
                    <td key={i} className="px-1.5 md:px-4 py-4 text-center text-[11px] md:text-sm font-black leading-snug">
                      {value}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-8 bg-[#EEF3F8] border-2 border-black/10 rounded-2xl p-5 text-sm font-medium text-gray-700 leading-relaxed">
          <strong className="font-black text-black">Important to know: </strong>
          {whatsappAiNotes.join(" · ")}.
        </p>
      </div>

      {/* Demo CTA */}
      <div className="mt-10 bg-black text-white rounded-[2rem] border-[3px] border-black p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[8px_8px_0px_0px_rgba(92,130,163,1)]">
        <div>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight">See it working first: ask for a free demo.</h3>
          <p className="text-gray-300 text-sm md:text-base font-medium mt-2">
            Payment: {pricingTerms.payment} Level 1 is ready in 2–3 days.
          </p>
        </div>
        <a
          href={whatsappLink(whatsappMessages.whatsappAiDemo())}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#25D366] text-black px-6 py-4 rounded-xl border-[3px] border-black font-black text-xs uppercase tracking-widest whitespace-nowrap hover:-translate-y-0.5 transition-transform"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          Book a free demo
        </a>
      </div>
    </section>
  )
}
