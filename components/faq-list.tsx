import { ChevronDown } from "lucide-react"
import type { Faq } from "@/lib/faqs"

/**
 * FAQ accordion built on native <details>/<summary>.
 *
 * Answers are always present in the server-rendered HTML (visible to search
 * engines and to visitors without JavaScript) and expand reliably on every
 * device. The shared `name` attribute keeps one item open at a time in
 * browsers that support exclusive accordions.
 */
export function FaqList({ faqs, groupName = "faq" }: { faqs: Faq[]; groupName?: string }) {
  return (
    <div className="w-full space-y-4">
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          name={groupName}
          open={index === 0}
          className="group border-[3px] border-black rounded-2xl bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] open:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-shadow overflow-hidden"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-6 text-left text-base md:text-lg font-black uppercase tracking-tight text-[#0B0B0B] [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#5C82A3]/50">
            <span>{faq.question}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-6 shrink-0 translate-y-0.5 text-black transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="px-6 pb-6 pt-4 border-t-2 border-black/5 text-gray-700 font-bold text-sm md:text-base leading-relaxed">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
