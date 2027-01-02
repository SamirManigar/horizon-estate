import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Phone, Mail, Check, ArrowUpRight } from 'lucide-react'
import { PRINCIPAL_ADVISOR, type AgentProfile } from '../data/horizonData'

interface AgentsSectionProps {
  onContactAgent: (agent: AgentProfile) => void
  onBookCall: (context: string) => void
}

export const AgentsSection: React.FC<AgentsSectionProps> = ({
  onContactAgent,
  onBookCall,
}) => {
  const agent = PRINCIPAL_ADVISOR
  const [revealed, setRevealed] = useState(false)
  const [copied, setCopied] = useState(false)

  const handlePhone = () => {
    setRevealed(true)
    if (navigator.clipboard) {
      navigator.clipboard.writeText(agent.phoneFull).catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="agents" className="bg-white py-16 sm:py-20 md:py-24 scroll-mt-6">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#00A822] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E02E]" />
              Dedicated Advisory
            </span>
            <h2 className="tracking-[-0.035em] leading-[1.06] text-[30px] sm:text-[40px] md:text-[44px]">
              <span className="font-normal text-[#8C9096]">Meet Your </span>
              <span className="font-bold text-[#0D0E11]">Expert Advisor</span>
            </h2>
          </div>

          <p className="text-[13px] leading-[1.55] text-[#767A82] max-w-[330px]">
            One accountable point of contact for tours, pricing strategy, legal
            review, and closing.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] overflow-hidden border border-[#E8EAED] bg-white grid grid-cols-1 md:grid-cols-12 shadow-[0_20px_50px_-28px_rgba(13,14,17,0.18)]"
        >
          {/* Single Real Generated Portrait */}
          <div className="md:col-span-5 lg:col-span-4 relative aspect-[4/3.6] md:aspect-auto md:min-h-[380px] bg-[#ECECEC] overflow-hidden">
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414]/90 backdrop-blur-sm text-white text-[11.5px] font-semibold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#00E02E] text-[#00E02E]" />
              {agent.rating}
              <span className="font-normal text-white/65">({agent.reviews})</span>
            </span>

            <img
              src={agent.image}
              alt={agent.name}
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* Advisor Details */}
          <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0D0E11]">
                    {agent.name}
                  </h3>
                  <p className="text-[13.5px] text-[#767A82] mt-1">{agent.role}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00E02E]/12 text-[#008C1C] text-[11.5px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E02E]" />
                  Available for calls
                </span>
              </div>

              <p className="mt-5 text-[14px] sm:text-[14.5px] leading-[1.65] text-[#4E5158] max-w-[560px]">
                {agent.bio}
              </p>

              <p className="mt-2.5 text-[12px] text-[#8C9096]">
                Specialty:{' '}
                <span className="text-[#0D0E11] font-medium">{agent.specialty}</span>
              </p>

              {/* Key Stats Row */}
              <div className="mt-6 pt-6 border-t border-[#F0F1F3] grid grid-cols-3 gap-3 max-w-[520px] tabular-nums">
                <div className="rounded-[16px] bg-[#F8F9FA] p-3 sm:p-4">
                  <div className="text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#0D0E11]">
                    {agent.experience}
                  </div>
                  <div className="text-[11px] text-[#767A82] mt-0.5">Experience</div>
                </div>
                <div className="rounded-[16px] bg-[#F8F9FA] p-3 sm:p-4">
                  <div className="text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#0D0E11]">
                    {agent.closedVolume}
                  </div>
                  <div className="text-[11px] text-[#767A82] mt-0.5">Closed sales</div>
                </div>
                <div className="rounded-[16px] bg-[#F8F9FA] p-3 sm:p-4">
                  <div className="text-[15px] sm:text-[18px] font-bold tracking-[-0.02em] text-[#0D0E11] pt-1">
                    {agent.languages}
                  </div>
                  <div className="text-[11px] text-[#767A82] mt-1">Languages</div>
                </div>
              </div>
            </div>

            {/* Touch-friendly Action Pills */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <button
                type="button"
                onClick={() => onBookCall(`Private call with ${agent.name}`)}
                className="min-h-[48px] btn-neon rounded-full px-6 text-[13px] font-semibold inline-flex items-center justify-center gap-2"
              >
                Book 1-on-1 call
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handlePhone}
                className="min-h-[48px] btn-obsidian rounded-full px-5 text-[13px] font-medium tabular-nums inline-flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#00E02E]" />
                    Copied {agent.phoneFull}
                  </>
                ) : (
                  <>
                    <Phone className="w-3.5 h-3.5 text-[#00E02E]" />
                    {revealed ? agent.phoneFull : agent.phoneShort}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onContactAgent(agent)}
                className="min-h-[48px] px-5 rounded-full border border-[#E5E7EB] hover:border-[#141414] text-[#0D0E11] text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#767A82]" />
                Message
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
