import React from 'react'
import { motion } from 'framer-motion'
import { MediaFrame } from './MediaFrame'
import { FLOW_VIDEOS } from '../data/horizonData'

interface SmartSelectionSectionProps {
  onExplore: () => void
  onConsultation: () => void
}

export const SmartSelectionSection: React.FC<SmartSelectionSectionProps> = ({
  onExplore,
  onConsultation,
}) => {
  return (
    <section
      id="smart-selection"
      className="bg-white overflow-hidden py-16 md:py-32 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <h2 className="font-medium tracking-[-0.035em] leading-[1.06] text-[#0D0E11] text-[32px] sm:text-[46px] lg:text-[56px]">
              Smart selection
              <br />
              of premium real estate
            </h2>

            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#7A7C82] md:text-[#9A9CA1] max-w-[460px]">
              We offer a selection of premium real estate — from modern villas to
              historical residences — each chosen for its architectural integrity,
              location, and long-term value.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onExplore}
                className="min-h-[46px] btn-ink px-5 text-[12.5px] font-medium"
              >
                Explore homes
              </button>
              <button
                type="button"
                onClick={onConsultation}
                className="min-h-[46px] btn-outline-editorial px-5 text-[12.5px] font-medium"
              >
                Get consultation
              </button>
            </div>
          </motion.div>

          {/* 3-card cascading depth deck tuned cleanly for both mobile and desktop */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative h-[285px] sm:h-[360px] flex items-center justify-end pr-1 sm:pr-0">
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              whileInView={{ opacity: 0.36, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 sm:left-auto sm:right-[44%] w-[46%] max-w-[235px] aspect-[3/3.45] overflow-hidden bg-[#EDEDED] blur-[1.2px] shadow-md"
            >
              <img
                src="/assets/smart-villa-left.jpg"
                alt="Minimalist courtyard villa"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.92 }}
              whileInView={{ opacity: 0.88, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[18%] sm:left-auto sm:right-[22%] w-[48%] max-w-[260px] aspect-[3/3.55] overflow-hidden bg-[#E5E5E5] blur-[1.4px] shadow-[0_18px_40px_-14px_rgba(13,14,17,0.2)]"
            >
              <img
                src="/assets/smart-villa-twilight.jpg"
                alt="Twilight Mediterranean villa"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[59%] sm:w-[56%] max-w-[320px] aspect-[4/4.35] overflow-hidden bg-[#EAEAEA] shadow-[0_24px_60px_-18px_rgba(13,14,17,0.28)]"
            >
              <MediaFrame
                image="/assets/couple-poster.jpg"
                video={FLOW_VIDEOS.smartCouple}
                alt="Smiling couple hugging and holding house keys in sunlit modern home"
                className="w-full h-full"
                imgClassName="object-center object-[50%_20%]"
                ambient="none"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
