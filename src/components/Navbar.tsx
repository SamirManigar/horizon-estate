import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ArrowUpRight, Menu, X, Phone } from 'lucide-react'
import { NAV_ITEMS } from '../data/horizonData'
import { HorizonLogo } from './Icons'

interface NavbarProps {
  onOpenPostProperty: () => void
  onBookCall: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPostProperty, onBookCall }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  // Lock background scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const dropdownLinks: Record<string, { label: string; desc: string; href: string }[]> = {
    Properties: [
      { label: 'Buy residence', desc: 'Curated modern homes & villas', href: '#properties' },
      { label: 'Investment offers', desc: 'Yield-verified resort assets', href: '#investments' },
      { label: 'Smart selection', desc: 'Architectural highlights', href: '#smart-selection' },
    ],
    Careers: [
      { label: 'Meet our advisor', desc: 'Dedicated private advisory', href: '#agents' },
      { label: 'How we work', desc: '4-step acquisition process', href: '#how-it-works' },
    ],
  }

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FCFCFC]/95 backdrop-blur-md border-b border-[#E5E5E5]/85'
          : 'bg-[#FCFCFC]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 h-[62px] md:h-[74px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-10 lg:gap-12">
          <a href="#top" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <HorizonLogo />
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0D0E11]/85 hover:text-[#0D0E11] transition-colors"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#7A7C82] transition-transform duration-200 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <a
                    href={item.target}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0D0E11]/85 hover:text-[#0D0E11] transition-colors"
                  >
                    {item.label}
                    {item.badge && (
                      <span className="px-1.5 py-[1px] text-[10px] font-medium bg-[#0D0E11] text-white rounded-[2px] leading-tight">
                        {item.badge}
                      </span>
                    )}
                  </a>
                )}

                {item.hasDropdown && openDropdown === item.label && (
                  <div className="absolute left-0 top-full mt-3 w-64 bg-white border border-[#E5E5E5] rounded-[2px] shadow-lg p-2 z-50">
                    {dropdownLinks[item.label]?.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3 py-2.5 rounded-[2px] hover:bg-[#F8F8F8] transition-colors"
                      >
                        <div className="text-[13px] font-medium text-[#0D0E11]">
                          {sub.label}
                        </div>
                        <div className="text-[11px] text-[#7A7C82] mt-0.5">{sub.desc}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPostProperty}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-medium btn-outline-editorial"
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7A7C82]" />
            Post a property
          </button>

          <a
            href="tel:+12135550142"
            aria-label="Call advisor"
            className="md:hidden w-10 h-10 flex items-center justify-center border border-[#E5E5E5] rounded-[2px] text-[#0D0E11] bg-white"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-[#0D0E11] border border-[#E5E5E5] rounded-[2px] bg-white"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Full-Width Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-x-0 top-[62px] bottom-0 bg-[#0D0E11]/35 backdrop-blur-[1px] z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden absolute inset-x-0 top-full bg-[#FCFCFC] border-b border-[#E5E5E5] shadow-xl px-5 pt-3 pb-6 z-50"
            >
              <nav className="divide-y divide-[#F0F0F0]">
                {[
                  { label: 'Explore properties', sub: '6 curated listings with filters', href: '#properties' },
                  { label: 'How it works', sub: '4-step acquisition process', href: '#how-it-works' },
                  { label: 'Your advisor', sub: 'Olivia Barnes · 5.0 / 120 reviews', href: '#agents' },
                  { label: 'Investment offers', sub: 'Yield-verified coastal villas', href: '#investments', badge: 'New' },
                  { label: 'Smart selection', sub: 'Featured residences', href: '#smart-selection' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 active:opacity-60"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[15px] font-medium text-[#0D0E11]">
                        {link.label}
                        {link.badge && (
                          <span className="px-1.5 py-[1px] text-[10px] bg-[#0D0E11] text-white rounded-[2px]">
                            {link.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11.5px] text-[#9A9CA1] mt-0.5">{link.sub}</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9A9CA1] shrink-0" />
                  </a>
                ))}
              </nav>

              <div className="pt-4 mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onBookCall()
                  }}
                  className="min-h-[46px] text-[13px] font-medium btn-ink"
                >
                  Book a call
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenPostProperty()
                  }}
                  className="min-h-[46px] text-[13px] font-medium btn-outline-editorial"
                >
                  Post property
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
