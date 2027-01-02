import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/horizonData'

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="bg-white py-6 sm:py-10 px-2.5 sm:px-4 md:px-6 scroll-mt-6"
    >
      {/* Signature Full-Width Electric Green Band matching frame 05_testimonials.png */}
      <div className="max-w-[1440px] mx-auto rounded-[28px] sm:rounded-[34px] bg-[#00E02E] px-5 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-16 md:py-20 shadow-soft-emerald">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 className="tracking-[-0.035em] leading-[1.08] text-[30px] sm:text-[40px] md:text-[46px] text-[#0B120C]">
            <span className="font-normal">What </span>
            <span className="font-bold">Buyers</span>{' '}
            <span className="font-normal">Are </span>
            <span className="font-bold">Saying</span>
          </h2>

          <p className="text-[13px] leading-[1.55] text-[#0B120C]/80 max-w-[360px]">
            Explore honest stories from homeowners and investors who chose clarity,
            speed, and architectural excellence.
          </p>
        </div>

        {/* 3 Obsidian Satin Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card-obsidian-satin rounded-[20px] p-6 sm:p-7 flex flex-col justify-between min-h-[290px] sm:min-h-[330px] text-white border border-white/10 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="text-[54px] font-black leading-[0.72] text-[#00E02E] select-none"
                  >
                    &ldquo;
                  </span>
                  <span className="text-[11px] font-medium text-white/60 tabular-nums pt-1">
                    {item.rating} {item.reviewsLabel}
                  </span>
                </div>

                <p className="mt-5 text-[13.5px] sm:text-[14px] leading-[1.65] text-white/88">
                  {item.quote}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[15.5px] font-semibold text-white tracking-[-0.015em]">
                    {item.name}
                  </div>
                  <div className="text-[11.5px] text-white/55 mt-0.5">{item.role}</div>
                  <div className="flex items-center gap-1 mt-2">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx < item.stars
                            ? 'fill-[#00E02E] text-[#00E02E]'
                            : 'text-white/25'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Clean Monogram Badge (preserves single real face portrait exclusively for Olivia Barnes) */}
                <div className="w-12 h-12 rounded-full bg-white/8 border border-[#00E02E]/45 flex items-center justify-center shrink-0">
                  <span className="text-[13px] font-bold tracking-[0.04em] text-[#00E02E]">
                    {item.initials}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
