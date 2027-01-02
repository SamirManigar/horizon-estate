import React from 'react'
import { Mail, Phone } from 'lucide-react'

interface FooterProps {
  onBookCall: () => void
  onJoinCommunity: () => void
}

export const Footer: React.FC<FooterProps> = ({ onBookCall, onJoinCommunity }) => {
  return (
    <footer
      id="contact"
      className="bg-[#141414] text-white pt-14 sm:pt-16 pb-24 md:pb-10 scroll-mt-6"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-10 pb-12 border-b border-white/10">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[14px] font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-[12.5px] text-white/55">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#agents" className="hover:text-white transition-colors">
                  Our Advisor
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookCall}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h3 className="text-[14px] font-semibold text-white mb-4">Properties</h3>
            <ul className="space-y-2.5 text-[12.5px] text-white/55">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#featured" className="hover:text-white transition-colors">
                  Featured Homes
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Buyer Stories
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onJoinCommunity}
                  className="hover:text-white transition-colors"
                >
                  Off-Market Alerts
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 md:col-span-3">
            <h3 className="text-[14px] font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2.5 text-[12.5px] text-white/55">
              <li>
                <a href="#featured" className="hover:text-white transition-colors">
                  Market Guides
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookCall}
                  className="hover:text-white transition-colors"
                >
                  Advisory Support
                </button>
              </li>
              <li>
                <span className="text-white/40">Terms &amp; Agreement</span>
              </li>
              <li>
                <span className="text-white/40">Privacy Policy</span>
              </li>
            </ul>
          </div>

          {/* Contact Us with Circular Neon Green Badges matching frame 07_footer.png */}
          <div className="col-span-2 sm:col-span-1 md:col-span-4">
            <h3 className="text-[14px] font-semibold text-white mb-4">Contact us</h3>
            <div className="space-y-4">
              <a
                href="mailto:hello@horizonestate.com"
                className="flex items-center gap-3.5 group"
              >
                <span className="w-11 h-11 rounded-full bg-[#00E02E] text-[#0B120C] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <Mail className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <div>
                  <div className="text-[11px] text-white/50">Email</div>
                  <div className="text-[13px] font-medium text-white group-hover:text-[#00E02E] transition-colors">
                    hello@horizonestate.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+12135550142"
                className="flex items-center gap-3.5 group"
              >
                <span className="w-11 h-11 rounded-full bg-[#00E02E] text-[#0B120C] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <Phone className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <div>
                  <div className="text-[11px] text-white/50">Phone</div>
                  <div className="text-[13px] font-medium text-white tabular-nums group-hover:text-[#00E02E] transition-colors">
                    +1 (213) 555-0142
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-white/45">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00E02E]" />
            <span>HorizonEstate</span>
          </div>
          <p className="text-center">Copyright © 2027 Horizon Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
