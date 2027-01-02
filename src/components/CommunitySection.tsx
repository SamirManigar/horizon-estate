import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface CommunitySectionProps {
  onJoinCommunity: () => void
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({ onJoinCommunity }) => {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const topShift = useTransform(scrollYProgress, [0, 1], [-18, 14])
  const bottomShift = useTransform(scrollYProgress, [0, 1], [14, -14])

  return (
    <section
      id="community"
      ref={ref}
      className="bg-white py-20 sm:py-24 md:py-32 overflow-hidden scroll-mt-6"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Top Row: Giant Muted "JOIN OUR" + Signature Neon Green Pill Banner with Black Arrow Square */}
        <motion.div
          style={{ x: topShift }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-5 lg:gap-7"
        >
          <span className="text-[clamp(3.2rem,9.5vw,7.4rem)] font-medium tracking-[-0.045em] leading-[0.9] text-[#8C9096] uppercase text-center lg:text-left select-none">
            Join Our
          </span>

          <button
            type="button"
            onClick={onJoinCommunity}
            className="group w-full sm:w-auto sm:mx-auto lg:mx-0 max-w-[460px] rounded-[22px] bg-[#00E02E] hover:bg-[#00C929] p-2.5 pl-6 flex items-center justify-between gap-4 text-left transition-all shadow-[0_18px_46px_-18px_rgba(0,224,46,0.65)] active:scale-[0.99]"
          >
            <span className="text-[12.5px] sm:text-[13px] font-medium leading-[1.4] text-[#0B120C] max-w-[260px]">
              Get private off-market drops, market insights, and early access to new
              architectural releases.
            </span>

            <span className="w-[62px] h-[62px] sm:w-[70px] sm:h-[70px] shrink-0 rounded-[16px] bg-[#141414] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105">
              <ArrowUpRight className="w-7 h-7" strokeWidth={2.1} />
            </span>
          </button>
        </motion.div>

        {/* Bottom Row: Giant Solid Black "COMMUNITY" matching frame 06_community.png */}
        <motion.div style={{ x: bottomShift }} className="mt-2 sm:mt-3 text-center">
          <h2 className="text-[clamp(3.25rem,11.6vw,9.2rem)] font-semibold tracking-[-0.045em] leading-[0.88] text-[#0D0E11] uppercase select-none">
            Community
          </h2>
        </motion.div>
      </div>
    </section>
  )
}
