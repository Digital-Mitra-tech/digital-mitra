import { RetroChatBot } from "@/components/retro-chat-bot"
import { Navigation } from "@/components/navigation"
import { Preloader } from "@/components/preloader"
import { ContactProvider } from "@/context/contact-context"
import { SmoothScroll } from "@/components/ui/smooth-scroll"
import { CookieConsent } from "@/components/cookie-consent"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ContactProvider>
      <Preloader />
      <Navigation />
      <SmoothScroll>
        <div className="relative z-10">
          {children}
        </div>
      </SmoothScroll>
      <RetroChatBot />
      <CookieConsent />
      <WhatsAppButton />
    </ContactProvider>
  )
}
