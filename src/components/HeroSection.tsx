import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, Menu, X, Check, ArrowUpRight } from 'lucide-react'
import {
  FLOW_VIDEOS,
  HERO_NAV_LINKS,
  LOCATION_OPTIONS,
  LOOKING_FOR_OPTIONS,
  PRICE_RANGE_OPTIONS,
} from '../data/horizonData'
import { MediaFrame } from './MediaFrame'

export interface HeroSearchFilters {
  type: string
  priceLabel: string
  location: string
}

interface HeroSectionProps {
  filters: HeroSearchFilters
  onChangeFilters: (next: HeroSearchFilters) => void
  onSearch: () => void
  onOpenSignIn: () => void
  onOpenBookCall: () => void
  onQuickCategory: (category: 'Buy' | 'Rent' | 'Sell') => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  filters,
  onChangeFilters,
  onSearch,
  onOpenSignIn,
  onOpenBookCall,
  onQuickCategory,
}) => {
  const [activeNav, setActiveNav] = useState<string>('buy')
  const [openField, setOpenField] = useState<'type' | 'price' | 'location' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const searchBarRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -28])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        setOpenField(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const handleNavClick = (id: string, href: string) => {
    setActiveNav(id)
    setMobileMenuOpen(false)
    if (id === 'buy') onQuickCategory('Buy')
    if (id === 'rent') onQuickCategory('Rent')
    if (id === 'sell') onQuickCategory('Sell')
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-white pt-2.5 sm:pt-4 md:pt-5 pb-4 px-2.5 sm:px-4 md:px-6"
    >
      {/* Rounded Dark Twilight Hero Container matching reference frame 01_hero.png */}
      <div className="relative max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[30px] md:rounded-[34px] overflow-hidden bg-[#0A1320] min-h-[540px] sm:min-h-[610px] lg:min-h-[680px] flex flex-col justify-between shadow-[0_24px_70px_-24px_rgba(10,19,32,0.38)]">
        {/* Live Google Flow Hero Villa Video with subtle scroll-linked parallax + twilight grade */}
        <motion.div
          style={{ y: mediaY, scale: mediaScale }}
          className="absolute inset-0 will-change-transform"
        >
          <MediaFrame
            image="/assets/hero-poster.jpg"
            video={FLOW_VIDEOS.heroVilla}
            alt="Modern cantilevered twilight villa with warm glowing interior lights"
            className="w-full h-full"
            imgClassName="object-center md:object-[50%_58%]"
            ambient="none"
            priority
          />
          {/* Rich twilight architectural navy-obsidian atmospheric grading */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#061428]/78 via-[#0B192B]/38 to-[#070B11]/78"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,224,46,0.06),transparent_55%)]"
          />
        </motion.div>

        {/* Overlay Header Bar */}
        <header className="relative z-30 flex items-center justify-between px-4 sm:px-7 md:px-10 pt-4 sm:pt-6">
          <a
            href="#top"
            className="flex items-center gap-2 text-white group shrink-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#00E02E] shadow-[0_0_12px_rgba(0,224,46,0.8)]" />
            <span className="text-[14px] sm:text-[15px] font-semibold tracking-[-0.02em]">
              Horizon<span className="font-light text-white/80">Estate</span>
            </span>
          </a>

          {/* Center Frosted Glass Pill Navbar (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 hero-glass-nav rounded-full p-1"
          >
            {HERO_NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id, link.href)}
                  className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-[#0D0E11] shadow-sm'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
          </nav>

          {/* Right Neon Green Sign In CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSignIn}
              className="btn-neon rounded-full px-4 sm:px-5 py-2 text-[12.5px] font-semibold min-h-[38px]"
            >
              Sign in
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-[38px] h-[38px] rounded-full hero-glass-nav flex items-center justify-center text-white"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Centered Split-Weight Hero Headline */}
        <motion.div
          style={{ y: headlineY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center px-5 pt-10 sm:pt-12 pb-8 sm:pb-24 md:pb-36"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/18 backdrop-blur-md text-[11px] sm:text-[12px] text-white/90 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E02E] animate-pulse" />
            Curated Architectural Real Estate
          </div>

          <h1 className="text-white tracking-[-0.035em] leading-[1.03] text-[38px] sm:text-[54px] md:text-[66px] lg:text-[74px] drop-shadow-[0_6px_28px_rgba(0,0,0,0.28)]">
            <span className="font-bold">Real Estate</span>{' '}
            <span className="font-light text-white/92">Made Easy</span>
            <br />
            <span className="font-light text-white/92">&amp; Transparent</span>
          </h1>

          <p className="mt-4 max-w-[460px] mx-auto text-[13px] sm:text-[14.5px] leading-[1.55] text-white/75">
            Verified architectural homes, direct advisory guidance, and clear pricing
            from first tour to key transfer.
          </p>
        </motion.div>

        {/* Mobile stacked obsidian search bar inside bottom of hero */}
        <div className="md:hidden relative z-20 px-4 pb-5">
          <div className="bg-[#141414]/95 backdrop-blur-md rounded-[22px] p-3.5 border border-white/10 shadow-2xl space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <label className="block text-[10px] font-medium text-white/50 px-1 mb-1">
                  Looking for
                </label>
                <button
                  type="button"
                  onClick={() => setOpenField((f) => (f === 'type' ? null : 'type'))}
                  className="w-full min-h-[42px] px-3 rounded-[12px] bg-white/8 border border-white/10 text-[12px] text-white flex items-center justify-between gap-1"
                >
                  <span className="truncate">{filters.type === 'All property types' ? 'Any type' : filters.type}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-white/50 shrink-0" />
                </button>
              </div>
              <div className="relative">
                <label className="block text-[10px] font-medium text-white/50 px-1 mb-1">
                  Location
                </label>
                <button
                  type="button"
                  onClick={() => setOpenField((f) => (f === 'location' ? null : 'location'))}
                  className="w-full min-h-[42px] px-3 rounded-[12px] bg-white/8 border border-white/10 text-[12px] text-white flex items-center justify-between gap-1"
                >
                  <span className="truncate">{filters.location === 'All locations' ? 'Anywhere' : filters.location}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-white/50 shrink-0" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-medium text-white/50 px-1 mb-1">
                Price range
              </label>
              <button
                type="button"
                onClick={() => setOpenField((f) => (f === 'price' ? null : 'price'))}
                className="w-full min-h-[42px] px-3 rounded-[12px] bg-white/8 border border-white/10 text-[12px] text-white flex items-center justify-between"
              >
                <span className="tabular-nums">{filters.priceLabel}</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/50 shrink-0" />
              </button>
            </div>

            <AnimatePresence>
              {openField && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-1.5 flex flex-wrap gap-1.5">
                    {(openField === 'type'
                      ? LOOKING_FOR_OPTIONS
                      : openField === 'location'
                      ? LOCATION_OPTIONS
                      : PRICE_RANGE_OPTIONS.map((p) => p.label)
                    ).map((opt) => {
                      const isSel =
                        (openField === 'type' && filters.type === opt) ||
                        (openField === 'location' && filters.location === opt) ||
                        (openField === 'price' && filters.priceLabel === opt)
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            onChangeFilters({
                              ...filters,
                              ...(openField === 'type' ? { type: opt } : {}),
                              ...(openField === 'location' ? { location: opt } : {}),
                              ...(openField === 'price' ? { priceLabel: opt } : {}),
                            })
                            setOpenField(null)
                          }}
                          className={`px-3 py-1.5 rounded-full text-[11.5px] font-medium transition-colors ${
                            isSel
                              ? 'bg-[#00E02E] text-[#0D0E11]'
                              : 'bg-white/10 text-white/85'
                          }`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                setOpenField(null)
                onSearch()
              }}
              className="w-full min-h-[46px] btn-neon rounded-[14px] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              Search Properties
            </button>
          </div>
        </div>

        {/* Desktop White Cutout Cradle holding Obsidian Pill Search Bar (exact signature from 01_hero.png!) */}
        <div
          ref={searchBarRef}
          className="hidden md:flex justify-center relative z-30 mt-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-t-[32px] pt-3.5 px-4 pb-0 shadow-[0_-10px_30px_-18px_rgba(0,0,0,0.2)]"
          >
            <div className="bg-[#141414] rounded-[24px] p-3 pl-5 pr-3 flex items-center gap-3 min-w-[660px] lg:min-w-[740px]">
              {/* Looking for */}
              <div className="relative flex-1">
                <span className="block text-[11px] font-medium text-white/75 mb-1">
                  Looking for
                </span>
                <button
                  type="button"
                  onClick={() => setOpenField((f) => (f === 'type' ? null : 'type'))}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] bg-white/[0.08] border border-white/10 text-[12px] text-white/90 hover:border-white/25 transition-colors"
                >
                  <span className="truncate">{filters.type}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-white/55 transition-transform ${openField === 'type' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openField === 'type' && (
                    <motion.ul
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute left-0 right-0 bottom-full mb-2 bg-[#1A1C1B] border border-white/15 rounded-[14px] p-1.5 shadow-2xl z-50"
                    >
                      {LOOKING_FOR_OPTIONS.map((opt) => (
                        <li key={opt}>
                          <button
                            type="button"
                            onClick={() => {
                              onChangeFilters({ ...filters, type: opt })
                              setOpenField(null)
                            }}
                            className={`w-full px-3 py-2 rounded-[10px] text-left text-[12.5px] flex items-center justify-between transition-colors ${
                              filters.type === opt
                                ? 'bg-[#00E02E] text-[#0B0D0C] font-semibold'
                                : 'text-white/85 hover:bg-white/10'
                            }`}
                          >
                            {opt}
                            {filters.type === opt && <Check className="w-3.5 h-3.5" />}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Price */}
              <div className="relative flex-1">
                <span className="block text-[11px] font-medium text-white/75 mb-1">
                  Price
                </span>
                <button
                  type="button"
                  onClick={() => setOpenField((f) => (f === 'price' ? null : 'price'))}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] bg-white/[0.08] border border-white/10 text-[12px] text-white/90 tabular-nums hover:border-white/25 transition-colors"
                >
                  <span className="truncate">{filters.priceLabel}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-white/55 transition-transform ${openField === 'price' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openField === 'price' && (
                    <motion.ul
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute left-0 right-0 bottom-full mb-2 bg-[#1A1C1B] border border-white/15 rounded-[14px] p-1.5 shadow-2xl z-50"
                    >
                      {PRICE_RANGE_OPTIONS.map((opt) => (
                        <li key={opt.label}>
                          <button
                            type="button"
                            onClick={() => {
                              onChangeFilters({ ...filters, priceLabel: opt.label })
                              setOpenField(null)
                            }}
                            className={`w-full px-3 py-2 rounded-[10px] text-left text-[12.5px] tabular-nums flex items-center justify-between transition-colors ${
                              filters.priceLabel === opt.label
                                ? 'bg-[#00E02E] text-[#0B0D0C] font-semibold'
                                : 'text-white/85 hover:bg-white/10'
                            }`}
                          >
                            {opt.label}
                            {filters.priceLabel === opt.label && <Check className="w-3.5 h-3.5" />}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Locations */}
              <div className="relative flex-1">
                <span className="block text-[11px] font-medium text-white/75 mb-1">
                  Locations
                </span>
                <button
                  type="button"
                  onClick={() => setOpenField((f) => (f === 'location' ? null : 'location'))}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] bg-white/[0.08] border border-white/10 text-[12px] text-white/90 hover:border-white/25 transition-colors"
                >
                  <span className="truncate">{filters.location}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-white/55 transition-transform ${openField === 'location' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openField === 'location' && (
                    <motion.ul
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute left-0 right-0 bottom-full mb-2 bg-[#1A1C1B] border border-white/15 rounded-[14px] p-1.5 shadow-2xl z-50"
                    >
                      {LOCATION_OPTIONS.map((opt) => (
                        <li key={opt}>
                          <button
                            type="button"
                            onClick={() => {
                              onChangeFilters({ ...filters, location: opt })
                              setOpenField(null)
                            }}
                            className={`w-full px-3 py-2 rounded-[10px] text-left text-[12.5px] flex items-center justify-between transition-colors ${
                              filters.location === opt
                                ? 'bg-[#00E02E] text-[#0B0D0C] font-semibold'
                                : 'text-white/85 hover:bg-white/10'
                            }`}
                          >
                            {opt}
                            {filters.location === opt && <Check className="w-3.5 h-3.5" />}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Circular Neon Green Search Button */}
              <button
                type="button"
                aria-label="Search properties"
                onClick={() => {
                  setOpenField(null)
                  onSearch()
                }}
                className="w-[54px] h-[54px] shrink-0 rounded-full btn-neon flex items-center justify-center shadow-[0_0_24px_rgba(0,224,46,0.38)]"
              >
                <Search className="w-5 h-5" strokeWidth={2.2} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Screen Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-50 bg-[#0D0E11]/55 backdrop-blur-sm flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[84%] max-w-[330px] h-full bg-[#141414] text-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00E02E]" />
                    <span className="text-[15px] font-semibold">HorizonEstate</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-4 divide-y divide-white/10">
                  {[
                    { id: 'buy', label: 'Featured Homes', sub: 'Explore verified residences', href: '#featured' },
                    { id: 'about', label: 'How We Help', sub: '26+ years of real estate mastery', href: '#about' },
                    { id: 'agents', label: 'Your Advisor', sub: 'Olivia Barnes · 5.0 rating', href: '#agents' },
                    { id: 'reviews', label: 'Buyer Reviews', sub: 'Verified client stories', href: '#reviews' },
                    { id: 'community', label: 'Join Community', sub: 'Early access & off-market drops', href: '#community' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id, item.href)}
                      className="w-full py-4 flex items-center justify-between text-left"
                    >
                      <div>
                        <div className="text-[16px] font-semibold text-white">{item.label}</div>
                        <div className="text-[12px] text-white/50 mt-0.5">{item.sub}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#00E02E]" />
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-2.5 pt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenBookCall()
                  }}
                  className="w-full min-h-[48px] btn-neon rounded-full text-[13.5px] font-semibold"
                >
                  Book a Consultation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenSignIn()
                  }}
                  className="w-full min-h-[46px] rounded-full border border-white/20 text-white text-[13px] font-medium"
                >
                  Sign in to Account
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
