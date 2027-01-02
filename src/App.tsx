import { useEffect, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { Check, Home, Sparkles, User, MessageSquare, PhoneCall } from 'lucide-react'
import { HeroSection, type HeroSearchFilters } from './components/HeroSection'
import { AboutBentoSection } from './components/AboutBentoSection'
import { FeaturedHomesSection } from './components/FeaturedHomesSection'
import { AgentsSection } from './components/AgentsSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { CommunitySection } from './components/CommunitySection'
import { Footer } from './components/Footer'
import { Modals, type ModalState } from './components/Modals'
import type { ListingCategory, PropertyListing } from './data/horizonData'

const MOBILE_TABS = [
  { id: 'featured', label: 'Homes', icon: Home },
  { id: 'about', label: 'About', icon: Sparkles },
  { id: 'agents', label: 'Advisor', icon: User },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
] as const

const DEFAULT_FILTERS: HeroSearchFilters = {
  type: 'All property types',
  priceLabel: 'Any price',
  location: 'All locations',
}

export function App() {
  const [filters, setFilters] = useState<HeroSearchFilters>(DEFAULT_FILTERS)
  const [activeCategory, setActiveCategory] = useState<ListingCategory | 'Saved'>('All')
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [modal, setModal] = useState<ModalState>({ type: 'none' })
  const [toast, setToast] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<string>('featured')

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2800)
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleToggleSave = (e: React.MouseEvent, property: PropertyListing) => {
    e.stopPropagation()
    const exists = savedIds.includes(property.id)
    setSavedIds((prev) =>
      exists ? prev.filter((id) => id !== property.id) : [...prev, property.id]
    )
    showToast(exists ? `Removed ${property.name} from saved` : `Saved ${property.name}`)
  }

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setActiveCategory('All')
  }

  useEffect(() => {
    const ids = MOBILE_TABS.map((t) => t.id)
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!nodes.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (hit?.target.id) setActiveSection(hit.target.id)
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    )
    nodes.forEach((n) => obs.observe(n))
    return () => obs.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0D0E11]">
        <main>
          <HeroSection
            filters={filters}
            onChangeFilters={setFilters}
            onSearch={() => scrollTo('featured')}
            onOpenSignIn={() => setModal({ type: 'signin' })}
            onOpenBookCall={() => setModal({ type: 'consultation', context: 'Book a private call' })}
            onQuickCategory={(cat) => {
              if (cat === 'Buy' || cat === 'Rent') setActiveCategory(cat)
            }}
          />

          <AboutBentoSection onExplore={() => scrollTo('featured')} />

          <FeaturedHomesSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchFilters={filters}
            onResetFilters={handleResetFilters}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectProperty={(property) => setModal({ type: 'property', property })}
          />

          <AgentsSection
            onContactAgent={(agent) => setModal({ type: 'agent', agent })}
            onBookCall={(context) => setModal({ type: 'consultation', context })}
          />

          <TestimonialsSection />

          <CommunitySection onJoinCommunity={() => setModal({ type: 'community' })} />
        </main>

        <Footer
          onBookCall={() => setModal({ type: 'consultation', context: 'Book a private call' })}
          onJoinCommunity={() => setModal({ type: 'community' })}
        />

        {/* Sleek Sticky Mobile Bottom Nav Bar (< md only) */}
        <nav
          aria-label="Mobile quick navigation"
          className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-[#141414]/94 backdrop-blur-lg border-t border-white/10 px-2 pt-2 pb-safe shadow-[0_-10px_28px_-10px_rgba(0,0,0,0.35)]"
        >
          <div className="grid grid-cols-5 items-center gap-1">
            {MOBILE_TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = activeSection === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollTo(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-[10px] transition-colors ${
                    isActive ? 'text-[#00E02E]' : 'text-white/55'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.2 : 1.7} />
                  <span className="text-[10px] font-medium leading-none">{tab.label}</span>
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => setModal({ type: 'consultation', context: 'Book a private call' })}
              className="flex flex-col items-center justify-center gap-1 py-1.5 mx-0.5 rounded-[12px] bg-[#00E02E] text-[#0B120C] font-semibold active:scale-95 transition-transform"
            >
              <PhoneCall className="w-[17px] h-[17px]" strokeWidth={2.2} />
              <span className="text-[10px] leading-none">Book</span>
            </button>
          </div>
        </nav>

        <Modals
          modal={modal}
          onClose={() => setModal({ type: 'none' })}
          onToast={showToast}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[90vw] bg-[#141414] text-white px-4 py-2.5 rounded-full text-[12.5px] font-medium shadow-xl border border-white/10 inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5 text-[#00E02E] shrink-0" />
              <span className="truncate">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
