import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { KPI_METRICS } from '../data/horizonData'
import { OdometerCounter } from './OdometerCounter'

export const MetricsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <section ref={ref} id="metrics" className="bg-[#F8F8F8] py-16 md:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start mb-10 md:mb-16">
          <div className="md:col-span-7">
            <h2 className="font-medium tracking-[-0.03em] leading-[1.08] text-[#0D0E11] text-[30px] sm:text-[42px] lg:text-[48px]">
              Reliable facilities
              <br />
              for stable investments
            </h2>
          </div>

          <div className="md:col-span-4 md:col-start-9 md:pt-2 space-y-2.5">
            <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-[#7A7C82] md:text-[#9A9CA1] max-w-[300px]">
              Our assets are not just square meters, it&apos;s an opportunity for
              your capital to work for you.
            </p>
            <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-[#7A7C82] md:text-[#9A9CA1] max-w-[300px]">
              We carefully select the best investment offers for our clients.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {KPI_METRICS.map((metric, cardIdx) => {
            const maxBar = Math.max(...metric.bars)
            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{
                  duration: 0.55,
                  delay: cardIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-white p-5 sm:p-6 md:p-7 flex flex-col justify-between min-h-[180px] sm:min-h-[220px] border border-[#F0F0F0] sm:border-transparent"
              >
                <div>
                  <span className="text-[11.5px] font-medium text-[#9A9CA1]">
                    {metric.label}
                  </span>
                  <div className="mt-2 text-[32px] md:text-[38px] font-medium tracking-[-0.03em] leading-none text-[#0D0E11]">
                    <OdometerCounter
                      start={metric.startValue}
                      end={metric.endValue}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      duration={980 + cardIdx * 90}
                      active={inView}
                    />
                  </div>
                </div>

                <div className="mt-8 h-[68px] sm:h-[78px] flex items-end gap-[5px] sm:gap-[6px]">
                  {metric.bars.map((val, barIdx) => {
                    const heightPct = (val / Math.max(73, maxBar)) * 100
                    return (
                      <div key={barIdx} className="flex-1 h-full flex items-end">
                        <motion.div
                          initial={{ height: '8%', opacity: 0.5 }}
                          animate={
                            inView
                              ? { height: `${heightPct}%`, opacity: 1 }
                              : { height: '8%', opacity: 0.5 }
                          }
                          transition={{
                            type: 'spring',
                            stiffness: 190,
                            damping: 22,
                            delay: cardIdx * 0.07 + barIdx * 0.035,
                          }}
                          className="w-full bg-[#E6E6E6] relative overflow-hidden"
                        >
                          <div className="absolute inset-x-0 top-0 h-[2.5px] bg-[#0D0D0D]" />
                        </motion.div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
