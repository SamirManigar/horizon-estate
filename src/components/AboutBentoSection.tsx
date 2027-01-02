import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FLOW_VIDEOS, STAT_ITEMS } from '../data/horizonData'
import { MediaFrame } from './MediaFrame'

interface AboutBentoSectionProps {
  onExplore: () => void
}

function CountUpNumber({ target, active }: { target: number; active: boolean }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) return
    let raf = 0
    const start = performance.now()
    const duration = 1100
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target])

  return <>{val}</>
}

export const AboutBentoSection: React.FC<AboutBentoSectionProps> = ({ onExplore }) => {
  const bentoRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const expInView = useInView(bentoRef, { once: true, amount: 0.25 })
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 })

  const { scrollYProgress } = useScroll({
    target: bentoRef,
    offset: ['start end', 'end start'],
  })
  const badgeY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const villaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.04])

  return (
    <section id="about" className="bg-white pt-16 sm:pt-20 md:pt-24 pb-12 md:pb-20 scroll-mt-6">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Centered Split-Weight Title matching frame 02_about_bento.png */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-[680px] mx-auto mb-12 md:mb-16"
        >
          <h2 className="tracking-[-0.035em] leading-[1.08] text-[30px] sm:text-[42px] md:text-[48px]">
            <span className="font-normal text-[#0D0E11]">Helping you </span>
            <span className="font-bold text-[#0D0E11]">find home</span>
            <br />
            <span className="font-normal text-[#8C9096]">that elevates your life</span>
          </h2>
        </motion.div>

        {/* 3-Column Bento Grid */}
        <div
          ref={bentoRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left Column: 26+ Card + Personalized Property Matches */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-start justify-between gap-6 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-[144px] h-[144px] sm:w-[158px] sm:h-[158px] shrink-0 rounded-[24px] border border-[#E5E7EB] bg-white flex flex-col items-center justify-center text-center shadow-[0_8px_28px_-20px_rgba(13,14,17,0.16)]"
            >
              <div className="text-[46px] sm:text-[50px] font-medium tracking-[-0.04em] leading-none text-[#00E02E] tabular-nums">
                <CountUpNumber target={26} active={expInView} />
                <sup className="text-[22px] font-semibold align-super ml-0.5">+</sup>
              </div>
              <span className="mt-2 text-[12px] leading-[1.3] text-[#4E5158] font-medium">
                Years of
                <br />
                Experience
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-left"
            >
              <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#0D0E11]">
                Personalized
                <br />
                Property Matches
              </h3>
              <p className="mt-2.5 text-[12.5px] sm:text-[13px] leading-[1.55] text-[#8C9096] max-w-[230px]">
                We listen to your goals and connect you with verified homes that truly
                fit your lifestyle.
              </p>
            </motion.div>
          </div>

          {/* Center Rounded Dusk Villa + Live Flow Offer Facade + Floating Neon Green Card */}
          <div className="lg:col-span-6 relative flex justify-center py-4 lg:py-0">
            <div className="relative w-full max-w-[440px] sm:max-w-[460px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[1/0.94] w-full rounded-[30px] overflow-hidden bg-[#141414] shadow-[0_26px_60px_-24px_rgba(13,14,17,0.28)]"
              >
                <motion.div style={{ scale: villaScale }} className="w-full h-full">
                  <MediaFrame
                    image="/assets/offer-poster.jpg"
                    video={FLOW_VIDEOS.offerFacade}
                    alt="Warmly illuminated minimalist modern house facade with swaying grasses"
                    className="w-full h-full"
                    ambient="none"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1318]/45 via-transparent to-[#0E1E36]/20"
                />
              </motion.div>

              {/* Overlapping Neon Green Floating Badge Card matching frame 02_about_bento.png */}
              <motion.button
                type="button"
                onClick={onExplore}
                style={{ y: badgeY }}
                className="group absolute -right-1 sm:-right-8 bottom-3 sm:bottom-8 w-[186px] sm:w-[210px] rounded-[24px] bg-[#00E02E] hover:bg-[#00C929] p-5 text-left transition-colors shadow-[0_20px_48px_-14px_rgba(0,224,46,0.55)]"
              >
                <p className="text-[16px] sm:text-[18px] leading-[1.2] tracking-[-0.02em] text-[#0B120C]">
                  Real Estate,
                  <br />
                  Made{' '}
                  <strong className="font-bold">
                    Remarkably
                    <br />
                    Simple.
                  </strong>
                </p>
                <div className="mt-5 flex justify-end">
                  <span className="w-10 h-10 rounded-full bg-white text-[#0D0E11] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                  </span>
                </div>
              </motion.button>
            </div>
          </div>

          {/* Right Column: Expert Guidance at Every Step */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:self-start lg:pt-8"
          >
            <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#0D0E11]">
              Expert Guidance
              <br />
              at Every Step
            </h3>
            <p className="mt-2.5 text-[12.5px] sm:text-[13px] leading-[1.55] text-[#8C9096] max-w-[260px]">
              From your first property tour to final closing, our dedicated desk makes
              every decision crystal clear.
            </p>
          </motion.div>
        </div>

        {/* Oversized Stats Strip with Crisp Unobstructed Black Label Pills */}
        <div
          ref={statsRef}
          className="mt-16 sm:mt-20 md:mt-24 pt-8 border-t border-[#F2F3F5] grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8 items-center"
        >
          {STAT_ITEMS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 22 }}
              animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col sm:flex-row items-center sm:items-end justify-center sm:justify-start gap-2 sm:gap-3"
            >
              <span className="text-[48px] sm:text-[62px] md:text-[72px] font-semibold tracking-[-0.045em] leading-[0.9] text-[#CFD3D7] tabular-nums select-none whitespace-nowrap">
                <CountUpNumber target={stat.value} active={statsInView} />
                {stat.unit}
                <sup className="text-[22px] sm:text-[26px] font-bold text-[#00E02E] align-super ml-0.5">
                  +
                </sup>
              </span>

              <span className="px-3 py-1.5 rounded-[10px] bg-[#141414] text-white text-[10.5px] sm:text-[11px] font-medium leading-[1.2] text-center sm:text-left whitespace-pre-line shadow-[0_8px_20px_-8px_rgba(0,0,0,0.38)] shrink-0 sm:mb-2">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
