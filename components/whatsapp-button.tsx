"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { usePathname } from "next/navigation"
import { siteConfig, whatsappLink, whatsappMessages } from "@/lib/site-config"
import { packageDetails } from "@/lib/data"
import { servicesData } from "@/lib/services-data"

/** Pick a WhatsApp opening message that matches the page the visitor is on. */
function messageForPath(pathname: string) {
  const [, section, slug] = pathname.split("/")
  if (section === "packages" && slug) {
    const pkg = packageDetails.find((p) => p.slug === slug)
    if (pkg) return whatsappMessages.package(pkg.title)
  }
  if (section === "services" && slug) {
    const service = servicesData.find((s) => s.slug === slug)
    if (service) return whatsappMessages.service(service.title)
  }
  if (section === "portfolio") return whatsappMessages.portfolio
  if (section === "packages") return whatsappMessages.consultation
  return whatsappMessages.general
}

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)
  const [hasShownOnce, setHasShownOnce] = useState(false)
  const pathname = usePathname() || "/"

  useEffect(() => {
    if (hasShownOnce) return
    const timer = setTimeout(() => {
      setShowTooltip(true)
      setHasShownOnce(true)
    }, 4000)
    return () => clearTimeout(timer)
  }, [hasShownOnce])

  const href = whatsappLink(messageForPath(pathname))

  return (
    <div className="fixed bottom-6 right-6 z-[9997] flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-black rounded-2xl translate-x-1 translate-y-1" />
            <div className="relative bg-white border-[3px] border-black rounded-2xl px-4 py-3 flex items-center gap-3 shadow-none">
              <div>
                <p className="font-black text-xs uppercase tracking-widest text-black">Talk to our team</p>
                <p className="text-[10px] text-gray-400 font-bold">{siteConfig.workingHoursShort}</p>
              </div>
              <button
                onClick={() => setShowTooltip(false)}
                className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all shrink-0"
                aria-label="Dismiss"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => setShowTooltip(true)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-shadow"
        style={{ backgroundColor: "#25D366" }}
      >
        {/* WhatsApp SVG */}
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>

        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: "#25D366" }} />
      </motion.a>
    </div>
  )
}
