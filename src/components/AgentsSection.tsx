import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Phone, Mail, Star, ArrowRight } from 'lucide-react'
import { AGENTS, type AgentProfile } from '../data/horizonData'
import { HorizonLogo } from './Icons'

interface AgentsSectionProps {
  onContactAgent: (agent: AgentProfile) => void
  onBookConsultation: (context?: string) => void
}

export const AgentsSection: React.FC<AgentsSectionProps> = ({
  onContactAgent,
  onBookConsultation,
}) => {
  const agent = AGENTS[0]
  const [showFullPhone, setShowFullPhone] = useState(false)
  const [copied, setCopied] = useState(false)

  const handlePhoneClick = () => {
    setShowFullPhone(true)
    if (navigator.clipboard) {
      navigator.clipboard.writeText(agent.phoneFull).catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      id="agents"
      className="bg-[#FCFCFC] border-t border-[#EFEFEF] py-16 md:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 md:mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#9A9CA1] font-medium">
              Private Advisory
            </span>
            <h2 className="mt-1.5 text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] leading-[1.1] text-[#0D0E11]">
              Your dedicated advisor
            </h2>
          </div>
          <p className="text-[12.5px] text-[#7A7C82] max-w-[320px] leading-[1.5]">
            One direct point of contact from initial brief and private tours through
            closing and handover.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white border border-[#EBEBEB] grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-[0_14px_40px_-24px_rgba(13,14,17,0.12)]"
        >
          {/* Studio Portrait Left */}
          <div className="md:col-span-5 lg:col-span-4 relative aspect-[4/3.8] md:aspect-auto md:min-h-[390px] bg-[#ECECEC] overflow-hidden">
            <HorizonLogo
              compact
              className="absolute left-4 top-4 z-10 opacity-90"
            />
            <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[11px] font-medium text-[#0D0E11] rounded-[2px] tabular-nums">
              <Star className="w-3 h-3 fill-[#0D0E11] text-[#0D0E11]" />
              {agent.rating}
            </span>
            <img
              src={agent.image}
              alt={agent.name}
              className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* Editorial Advisor Details Right */}
          <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-medium tracking-[-0.03em] leading-[1.1] text-[#0D0E11]">
                    {agent.name}
                  </h3>
                  <p className="text-[13px] text-[#7A7C82] mt-1">{agent.role}</p>
                </div>

                <div className="flex items-baseline gap-1.5 tabular-nums bg-[#F8F8F8] border border-[#EFEFEF] px-3.5 py-2 rounded-[2px]">
                  <span className="text-[20px] font-medium text-[#0D0E11]">
                    {agent.rating}
                  </span>
                  <span className="text-[11.5px] text-[#7A7C82]">
                    / {agent.reviews} reviews
                  </span>
                </div>
              </div>

              <p className="mt-5 text-[14px] leading-[1.65] text-[#4E5158] max-w-[580px]">
                {agent.bio}
              </p>

              <p className="mt-2.5 text-[12px] text-[#9A9CA1]">
                Focus: <span className="text-[#0D0E11]">{agent.specialty}</span>
              </p>

              {/* Key advisor metrics strip */}
              <div className="mt-6 pt-6 border-t border-[#F1F1F1] grid grid-cols-3 gap-4 max-w-[520px] tabular-nums">
                <div>
                  <div className="text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#0D0E11]">
                    {agent.experience}
                  </div>
                  <div className="text-[11px] text-[#9A9CA1] mt-0.5">Experience</div>
                </div>
                <div>
                  <div className="text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#0D0E11]">
                    {agent.closedVolume}
                  </div>
                  <div className="text-[11px] text-[#9A9CA1] mt-0.5">Closed sales</div>
                </div>
                <div>
                  <div className="text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#0D0E11] pt-[2px]">
                    {agent.languages}
                  </div>
                  <div className="text-[11px] text-[#9A9CA1] mt-1">Languages</div>
                </div>
              </div>
            </div>

            {/* Touch-friendly contact actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <button
                type="button"
                onClick={handlePhoneClick}
                className="btn-ink min-h-[46px] px-5 text-[13px] font-medium tabular-nums inline-flex items-center justify-center gap-2"
                title="Tap to reveal & copy phone number"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Copied {agent.phoneFull}
                  </>
                ) : (
                  <>
                    <Phone className="w-3.5 h-3.5" />
                    {showFullPhone ? agent.phoneFull : agent.phoneShort}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onContactAgent(agent)}
                className="btn-outline-editorial min-h-[46px] px-5 text-[13px] font-medium inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-[#7A7C82]" />
                Send message
              </button>

              <button
                type="button"
                onClick={() => onBookConsultation(`Private call with ${agent.name}`)}
                className="sm:ml-auto min-h-[46px] px-4 text-[13px] font-medium text-[#0D0E11] hover:opacity-70 inline-flex items-center justify-center gap-1.5 transition-opacity"
              >
                Book 1-on-1 call
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
