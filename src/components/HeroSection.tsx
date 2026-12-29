import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { MediaFrame } from './MediaFrame'
import { FLOW_VIDEOS } from '../data/horizonData'

interface HeroSectionProps {
  onBookCall: () => void
  onExplore?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookCall, onExplore }) => {
  return (
    <section
      id="top"
      className="relative bg-[#FCFCFC] overflow-hidden pt-5 md:pt-8"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start pb-4 md:pb-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <h1 className="font-medium tracking-[-0.035em] leading-[1.03] text-[#0D0E11] text-[38px] sm:text-[54px] lg:text-[72px]">
              Find a place you
              <br />
              will call home
            </h1>

            <p className="md:hidden mt-3 text-[13px] leading-[1.55] text-[#7A7C82] max-w-[320px]">
              With us you will find not just accommodation, but a place where your
              new life begins, full of cosiness and possibilities.
            </p>

            <div className="mt-5 md:mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBookCall}
                className="flex-1 sm:flex-none min-h-[46px] md:min-h-0 btn-ink px-5 py-2.5 text-[13px] font-medium"
              >
                Book a call
              </button>
              {onExplore && (
                <button
                  type="button"
                  onClick={onExplore}
                  className="md:hidden flex-1 min-h-[46px] btn-outline-editorial px-4 py-2.5 text-[13px] font-medium inline-flex items-center justify-center gap-1.5"
                >
                  Explore homes
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#7A7C82]" />
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block md:col-span-4 md:col-start-9 pt-3"
          >
            <p className="text-[13px] leading-[1.55] text-[#9A9CA1] max-w-[290px]">
              With us you will find not just accommodation, but a place where your
              new life begins, full of cosiness and possibilities.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Architectural villa Flow video bleeding cleanly across container width */}
      <motion.div
        initial={{ opacity: 0, scale: 1.015 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-[310px] sm:h-[420px] lg:h-[480px] xl:h-[520px] mt-2"
      >
        <MediaFrame
          image="/assets/hero-poster.jpg"
          video={FLOW_VIDEOS.heroVilla}
          alt="Modern cantilevered dark architectural villa with glass balconies and parked grey sports coupe"
          className="w-full h-full"
          imgClassName="object-center md:object-[50%_58%]"
          ambient="none"
          priority
        />
        {/* Subtle pure white top mist fade echoing the reference bright overcast sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 md:h-28 bg-gradient-to-b from-[#FCFCFC] via-[#FCFCFC]/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}
