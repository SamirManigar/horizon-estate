import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { HorizonLogo } from './Icons'

interface FooterProps {
  onBookCall: () => void
  onOpenPostProperty: () => void
}

export const Footer: React.FC<FooterProps> = ({ onBookCall, onOpenPostProperty }) => {
  return (
    <footer className="bg-[#FCFCFC] border-t border-[#E5E5E5] pb-24 md:pb-0">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-10 items-start">
          <div className="col-span-2 md:col-span-5">
            <HorizonLogo />
            <p className="mt-4 text-[13px] leading-[1.6] text-[#7A7C82] max-w-[300px]">
              Architectural residences and capital-verified coastal investments
              across Europe, North America, and the Caribbean.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBookCall}
                className="btn-ink min-h-[42px] px-5 text-[12.5px] font-medium"
              >
                Book a call
              </button>
              <button
                type="button"
                onClick={onOpenPostProperty}
                className="btn-outline-editorial min-h-[42px] px-4 text-[12.5px] font-medium"
              >
                Post a property
              </button>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-2.5 text-[12.5px]">
            <div className="font-medium text-[#0D0E11] mb-3">Explore</div>
            <a href="#properties" className="block py-0.5 text-[#7A7C82] hover:text-[#0D0E11]">
              Properties
            </a>
            <a href="#investments" className="block py-0.5 text-[#7A7C82] hover:text-[#0D0E11]">
              Investments
            </a>
            <a href="#how-it-works" className="block py-0.5 text-[#7A7C82] hover:text-[#0D0E11]">
              How it works
            </a>
            <a href="#agents" className="block py-0.5 text-[#7A7C82] hover:text-[#0D0E11]">
              Your advisor
            </a>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-2.5 text-[12.5px]">
            <div className="font-medium text-[#0D0E11] mb-3">Regions</div>
            <span className="block py-0.5 text-[#7A7C82]">Los Angeles & Aspen</span>
            <span className="block py-0.5 text-[#7A7C82]">Mykonos & Cyclades</span>
            <span className="block py-0.5 text-[#7A7C82]">Tuscany & Siena</span>
            <span className="block py-0.5 text-[#7A7C82]">Comporta & Malaga</span>
          </div>

          <div className="col-span-2 md:col-span-3 space-y-2.5 text-[12.5px]">
            <div className="font-medium text-[#0D0E11] mb-3">Private Desk</div>
            <a
              href="mailto:olivia.barnes@horizonestate.com"
              className="inline-flex items-center gap-1 text-[#0D0E11] hover:underline"
            >
              olivia.barnes@horizonestate.com
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7A7C82]" />
            </a>
            <a
              href="tel:+12135550142"
              className="block text-[#7A7C82] hover:text-[#0D0E11] tabular-nums"
            >
              +1 (213) 555-0142
            </a>
            <p className="text-[11px] text-[#9A9CA1] pt-2">
              © 2026 Horizon Estate. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
