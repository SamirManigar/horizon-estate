import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROCESS_STEPS } from '../data/horizonData'
import { MediaFrame } from './MediaFrame'

interface ProcessSectionProps {
  onConsultation: (context?: string) => void
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onConsultation }) => {
  const [activeIndex, setActiveIndex] = useState(1)
  const activeStep = PROCESS_STEPS[activeIndex]

  return (
    <section id="how-it-works" className="bg-[#FCFCFC] py-16 md:py-28 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start mb-8 md:mb-16">
          <div className="md:col-span-7">
            <h2 className="font-medium tracking-[-0.03em] leading-[1.08] text-[#0D0E11] text-[30px] sm:text-[42px] lg:text-[48px]">
              See what we offer
              <br />
              and how it works
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pt-2">
            <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-[#7A7C82] md:text-[#9A9CA1] max-w-[300px]">
              Virtual tours, curated listings, and expert guidance — everything you
              need to explore and buy with confidence.
            </p>
          </div>
        </div>

        {/* Mobile horizontal pill step selector for instant thumb switching */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar touch-scroll-x -mx-5 px-5 sm:mx-0 sm:px-0 mb-5">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 min-h-[40px] px-4 py-2 text-[12px] font-medium rounded-[2px] border transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0D0E11] text-white border-[#0D0E11]'
                    : 'bg-white text-[#5F6268] border-[#E5E5E5]'
                }`}
              >
                0{idx + 1} · {step.title.split(' ')[0]}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Desktop left active step & stepper; stacks cleanly below media on mobile */}
          <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col justify-between lg:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="lg:pt-8"
              >
                <span className="lg:hidden text-[11px] font-medium uppercase tracking-[0.08em] text-[#9A9CA1]">
                  Step 0{activeIndex + 1} of 0{PROCESS_STEPS.length}
                </span>
                <h3 className="mt-1 lg:mt-0 text-[26px] md:text-[32px] font-medium tracking-[-0.03em] leading-[1.1] text-[#0D0E11] lg:whitespace-pre-line">
                  {activeStep.heading.replace('\n', ' ')}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#7A7C82] max-w-[340px] lg:max-w-[260px]">
                  {activeStep.description}
                </p>
                <button
                  type="button"
                  onClick={() => onConsultation(activeStep.title)}
                  className="mt-5 w-full sm:w-auto min-h-[46px] lg:min-h-0 btn-outline-editorial px-5 py-2.5 text-[12.5px] font-medium"
                >
                  {activeStep.ctaLabel}
                </button>
              </motion.div>
            </AnimatePresence>

            <ul className="hidden lg:block space-y-2.5">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left text-[12.5px] transition-colors duration-200 ${
                        isActive
                          ? 'text-[#0D0E11] font-medium'
                          : 'text-[#B4B6BC] hover:text-[#5F6268]'
                      }`}
                    >
                      {step.title}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right large architectural Flow video + floating white CAD floorplan inset */}
          <div className="order-1 lg:order-2 lg:col-span-8 relative">
            <div className="relative aspect-[4/3] sm:aspect-[1.2/1] lg:aspect-[1.12/1] w-full overflow-hidden bg-[#EAEAEA]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <MediaFrame
                    image={activeStep.image}
                    video={activeStep.video}
                    alt={activeStep.title}
                    className="w-full h-full"
                    ambient={activeStep.video ? 'none' : 'subtle'}
                  />
                </motion.div>
              </AnimatePresence>

              <AnimatePresence>
                {activeStep.showFloorplan && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-3 bottom-3 sm:right-7 sm:bottom-7 w-[38%] sm:w-[42%] max-w-[260px] bg-white p-2 sm:p-3.5 shadow-[0_14px_40px_-10px_rgba(13,14,17,0.18)]"
                  >
                    <img
                      src="/assets/floorplan-cad.jpg"
                      alt="Architectural floorplan blueprint"
                      className="w-full h-auto object-contain block"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
