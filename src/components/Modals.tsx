import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, ArrowRight, Maximize2, Layers, BedDouble, Bath } from 'lucide-react'
import { FLOW_VIDEOS, type AgentProfile, type PropertyListing } from '../data/horizonData'
import { MediaFrame } from './MediaFrame'

export type ModalState =
  | { type: 'none' }
  | { type: 'property'; property: PropertyListing }
  | { type: 'consultation'; context?: string }
  | { type: 'agent'; agent: AgentProfile }
  | { type: 'community' }
  | { type: 'signin' }

interface ModalsProps {
  modal: ModalState
  onClose: () => void
  onToast: (message: string) => void
}

export const Modals: React.FC<ModalsProps> = ({ modal, onClose, onToast }) => {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')

  const closeAndReset = () => {
    setSubmitted(false)
    setName('')
    setEmail('')
    setNote('')
    onClose()
  }

  const handleSubmit = (e: React.FormEvent, msg: string) => {
    e.preventDefault()
    setSubmitted(true)
    onToast(msg)
    window.setTimeout(() => closeAndReset(), 1300)
  }

  return (
    <AnimatePresence>
      {modal.type !== 'none' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeAndReset}
          className="fixed inset-0 z-50 bg-[#0A0D0C]/55 backdrop-blur-[3px] flex items-end sm:items-center justify-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-[540px] bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto pb-safe sm:pb-0"
          >
            {/* Mobile drag handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1">
              <span className="w-10 h-1 rounded-full bg-[#D8DADE]" />
            </div>

            <button
              type="button"
              aria-label="Close modal"
              onClick={closeAndReset}
              className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E5E7EB] flex items-center justify-center text-[#0D0E11] hover:border-[#141414] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {modal.type === 'property' && (
              <div>
                <div className="h-[225px] sm:h-[265px] bg-[#ECEEF0] overflow-hidden">
                  <img
                    src={modal.property.image}
                    alt={modal.property.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#0D0E11]">
                        {modal.property.name}
                      </h3>
                      <p className="text-[12.5px] text-[#767A82] mt-0.5">
                        {modal.property.subtitle} · {modal.property.location}
                      </p>
                    </div>
                    <span className="text-[20px] font-bold text-[#0D0E11] tabular-nums shrink-0">
                      {modal.property.priceFormatted}
                    </span>
                  </div>

                  <div className="mt-4 py-3 border-y border-[#F0F1F3] flex flex-wrap items-center gap-4 text-[12px] text-[#4E5158] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#00B824]" />
                      {modal.property.area} m²
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#00B824]" />
                      {modal.property.floors} {modal.property.floors === 1 ? 'Floor' : 'Floors'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5 text-[#00B824]" />
                      {modal.property.beds} Beds
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5 text-[#00B824]" />
                      {modal.property.baths} Baths
                    </span>
                  </div>

                  <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4E5158]">
                    {modal.property.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onToast(`Private tour requested for ${modal.property.name}.`)
                        closeAndReset()
                      }}
                      className="min-h-[48px] btn-neon rounded-full px-6 text-[13px] font-semibold inline-flex items-center justify-center gap-2"
                    >
                      Schedule private tour
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={closeAndReset}
                      className="min-h-[46px] rounded-full border border-[#E5E7EB] px-5 text-[13px] font-medium text-[#0D0E11] hover:border-[#141414] transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            {modal.type === 'community' && !submitted && (
              <div>
                <div className="relative h-[200px] sm:h-[220px] bg-[#141414] overflow-hidden">
                  <MediaFrame
                    image="/assets/couple-poster.jpg"
                    video={FLOW_VIDEOS.smartCouple}
                    alt="Happy homeowners holding new house keys"
                    className="w-full h-full"
                    imgClassName="object-center object-[50%_22%]"
                    ambient="none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-transparent" />
                  <span className="absolute left-5 bottom-4 px-3 py-1 rounded-full bg-[#00E02E] text-[#0B120C] text-[11px] font-semibold">
                    VIP Member Access
                  </span>
                </div>
                <form
                  onSubmit={(e) => handleSubmit(e, 'Welcome to the Horizon Estate community!')}
                  className="p-5 sm:p-7 space-y-4"
                >
                  <div>
                    <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#0D0E11]">
                      Join our private community
                    </h3>
                    <p className="mt-1 text-[13px] text-[#767A82]">
                      Receive weekly off-market listings and verified valuation briefs before
                      they go public.
                    </p>
                  </div>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full min-h-[46px] px-4 rounded-[12px] border border-[#E5E7EB] text-[14px] focus:outline-none focus:border-[#141414]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full min-h-[46px] px-4 rounded-[12px] border border-[#E5E7EB] text-[14px] focus:outline-none focus:border-[#141414]"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[48px] btn-neon rounded-full text-[13.5px] font-semibold"
                  >
                    Join free
                  </button>
                </form>
              </div>
            )}

            {(modal.type === 'consultation' ||
              modal.type === 'agent' ||
              modal.type === 'signin' ||
              (modal.type === 'community' && submitted)) && (
              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#00E02E] text-[#0B120C] flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" strokeWidth={2.5} />
                    </div>
                    <h3 className="mt-4 text-[21px] font-bold text-[#0D0E11]">
                      {modal.type === 'signin'
                        ? 'Magic link sent'
                        : modal.type === 'community'
                        ? "You're in!"
                        : 'Request confirmed'}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#767A82]">
                      {modal.type === 'signin'
                        ? 'Check your inbox for your secure sign-in link.'
                        : 'Olivia Barnes will follow up promptly.'}
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) =>
                      handleSubmit(
                        e,
                        modal.type === 'signin'
                          ? 'Secure sign-in link sent to your email.'
                          : modal.type === 'agent'
                          ? `Message sent to ${modal.agent.name}.`
                          : 'Consultation scheduled.'
                      )
                    }
                    className="space-y-4"
                  >
                    <div className="pr-8">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00A822]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00E02E]" />
                        Horizon Estate
                      </span>
                      <h3 className="mt-1.5 text-[24px] font-bold tracking-[-0.03em] text-[#0D0E11]">
                        {modal.type === 'signin'
                          ? 'Sign in to your account'
                          : modal.type === 'agent'
                          ? `Contact ${modal.agent.name}`
                          : modal.type === 'consultation' && modal.context
                          ? modal.context
                          : 'Book a private call'}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#767A82]">
                        {modal.type === 'signin'
                          ? 'Access saved homes, tour schedules, and private buyer briefs.'
                          : 'Share your details and our advisory desk will respond within 24 hours.'}
                      </p>
                    </div>

                    {modal.type !== 'signin' && (
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full min-h-[46px] px-4 rounded-[12px] border border-[#E5E7EB] text-[14px] focus:outline-none focus:border-[#141414]"
                      />
                    )}

                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="w-full min-h-[46px] px-4 rounded-[12px] border border-[#E5E7EB] text-[14px] focus:outline-none focus:border-[#141414]"
                    />

                    {modal.type !== 'signin' && (
                      <textarea
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Preferred location, budget, or tour dates..."
                        className="w-full px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px] focus:outline-none focus:border-[#141414] resize-none"
                      />
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[48px] btn-neon rounded-full text-[13.5px] font-semibold"
                    >
                      {modal.type === 'signin' ? 'Continue with email' : 'Confirm request'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
