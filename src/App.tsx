import { useEffect, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { Check, Search, Compass, TrendingUp, User, PhoneCall } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { FilterAndGridSection } from './components/FilterAndGridSection'
import { ProcessSection } from './components/ProcessSection'
import { AgentsSection } from './components/AgentsSection'
import { MetricsSection } from './components/MetricsSection'
import { InvestmentOffersSection } from './components/InvestmentOffersSection'
import { SmartSelectionSection } from './components/SmartSelectionSection'
import { Footer } from './components/Footer'
import { Modals, type ModalState } from './components/Modals'

const MOBILE_NAV = [
  { id: 'properties', label: 'Explore', icon: Search },
  { id: 'how-it-works', label: 'Process', icon: Compass },
  { id: 'investments', label: 'Invest', icon: TrendingUp },
  { id: 'agents', label: 'Advisor', icon: User },
] as const

export function App() {
  const [modal, setModal] = useState<ModalState>({ type: 'none' })
  const [toast, setToast] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<string>('properties')

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2800)
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Highlight active section in mobile bottom navigation bar
  useEffect(() => {
    const ids = MOBILE_NAV.map((item) => item.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F8F8] text-[#0D0E11]">
        <Navbar
          onOpenPostProperty={() => setModal({ type: 'post-property' })}
          onBookCall={() => setModal({ type: 'consultation', context: 'Book a private call' })}
        />

        <main>
          <HeroSection
            onBookCall={() => setModal({ type: 'consultation', context: 'Book a private call' })}
            onExplore={() => scrollTo('properties')}
          />

          <FilterAndGridSection
            onSelectProperty={(property) => setModal({ type: 'property', property })}
            onToast={showToast}
          />

          <ProcessSection
            onConsultation={(context) => setModal({ type: 'consultation', context })}
          />

          <AgentsSection
            onContactAgent={(agent) => setModal({ type: 'agent', agent })}
            onBookConsultation={(context) => setModal({ type: 'consultation', context })}
          />

          <MetricsSection />

          <InvestmentOffersSection
            onBookOffer={(offer) => setModal({ type: 'offer', offer })}
            onDownloadBrochure={(offer) =>
              showToast(`Preparing brochure PDF for ${offer.name}...`)
            }
          />

          <SmartSelectionSection
            onExplore={() => scrollTo('properties')}
            onConsultation={() =>
              setModal({ type: 'consultation', context: 'Private curation consultation' })
            }
          />
        </main>

        <Footer
          onBookCall={() => setModal({ type: 'consultation', context: 'Book a private call' })}
          onOpenPostProperty={() => setModal({ type: 'post-property' })}
        />

        {/* Thumb-friendly Sticky Bottom App Bar (Mobile only < md) */}
        <nav
          aria-label="Mobile quick navigation"
          className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-[#FCFCFC]/94 backdrop-blur-lg border-t border-[#E5E5E5] px-2 pt-2 pb-safe shadow-[0_-8px_24px_-12px_rgba(13,14,17,0.12)]"
        >
          <div className="grid grid-cols-5 items-center gap-1">
            {MOBILE_NAV.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-[2px] transition-colors ${
                    isActive ? 'text-[#0D0E11]' : 'text-[#9A9CA1]'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.1 : 1.7} />
                  <span className={`text-[10px] leading-none ${isActive ? 'font-semibold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => setModal({ type: 'consultation', context: 'Book a private call' })}
              className="flex flex-col items-center justify-center gap-1 py-1.5 mx-0.5 rounded-[2px] bg-[#0D0E11] text-white active:bg-[#23252b]"
            >
              <PhoneCall className="w-[17px] h-[17px]" strokeWidth={1.9} />
              <span className="text-[10px] font-medium leading-none">Book</span>
            </button>
          </div>
        </nav>

        {/* Interactive Modals (native bottom-sheet on mobile) */}
        <Modals
          modal={modal}
          onClose={() => setModal({ type: 'none' })}
          onToast={showToast}
        />

        {/* Toast confirmation banner */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[90vw] bg-[#0D0E11] text-white px-4 py-2.5 rounded-[2px] text-[12.5px] font-medium shadow-xl inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
