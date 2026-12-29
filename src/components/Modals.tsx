import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, ArrowRight } from 'lucide-react'
import type { PropertyListing, InvestmentOffer, AgentProfile } from '../data/horizonData'
import { PropertySpecs } from './Icons'

export type ModalState =
  | { type: 'none' }
  | { type: 'consultation'; context?: string }
  | { type: 'post-property' }
  | { type: 'property'; property: PropertyListing }
  | { type: 'offer'; offer: InvestmentOffer }
  | { type: 'agent'; agent: AgentProfile }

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
    window.setTimeout(() => closeAndReset(), 1350)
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
          className="fixed inset-0 z-50 bg-[#0D0E11]/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-[540px] bg-white rounded-t-[14px] sm:rounded-[2px] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto pb-safe sm:pb-0"
          >
            {/* Mobile bottom-sheet drag indicator */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-white">
              <span className="w-10 h-1 rounded-full bg-[#D8DADE]" />
            </div>

            <button
              type="button"
              aria-label="Close modal"
              onClick={closeAndReset}
              className="absolute right-4 top-4 z-10 w-9 h-9 flex items-center justify-center bg-white/95 border border-[#E5E5E5] rounded-full sm:rounded-[2px] hover:border-[#0D0E11] transition-colors"
            >
              <X className="w-4 h-4 text-[#0D0E11]" />
            </button>

            {modal.type === 'property' && (
              <div>
                <div className="h-[220px] sm:h-[270px] bg-[#EAEAEA] overflow-hidden">
                  <img
                    src={modal.property.image}
                    alt={modal.property.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[22px] font-medium tracking-[-0.025em] text-[#0D0E11]">
                      {modal.property.name}
                    </h3>
                    <span className="text-[20px] font-medium text-[#0D0E11] tabular-nums">
                      {modal.property.priceFormatted}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#7A7C82] mt-1">{modal.property.location}</p>
                  <PropertySpecs
                    area={modal.property.area}
                    floors={modal.property.floors}
                    beds={modal.property.beds}
                    baths={modal.property.baths}
                    className="mt-4"
                  />
                  <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4E5158]">
                    {modal.property.description}
                  </p>
                  <div className="mt-6 grid grid-cols-1 sm:flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onToast(`Private viewing requested for ${modal.property.name}.`)
                        closeAndReset()
                      }}
                      className="min-h-[46px] btn-ink px-5 text-[13px] font-medium inline-flex items-center justify-center gap-2"
                    >
                      Book private viewing
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={closeAndReset}
                      className="min-h-[44px] btn-outline-editorial px-4 text-[12.5px] font-medium"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            {(modal.type === 'consultation' ||
              modal.type === 'post-property' ||
              modal.type === 'offer' ||
              modal.type === 'agent') && (
              <div className="p-5 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="w-11 h-11 rounded-full bg-[#0D0E11] text-white flex items-center justify-center mx-auto">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 text-[20px] font-medium text-[#0D0E11]">
                      Request received
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#7A7C82]">
                      Olivia Barnes will reach out within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) =>
                      handleSubmit(
                        e,
                        modal.type === 'post-property'
                          ? 'Your property listing brief has been submitted.'
                          : modal.type === 'offer'
                          ? `Reservation request sent for ${modal.offer.name}.`
                          : modal.type === 'agent'
                          ? `Message sent to ${modal.agent.name}.`
                          : 'Consultation call scheduled.'
                      )
                    }
                    className="space-y-4"
                  >
                    <div className="pr-8">
                      <span className="text-[11px] uppercase tracking-[0.08em] text-[#9A9CA1]">
                        Horizon Estate Advisory
                      </span>
                      <h3 className="mt-1.5 text-[23px] font-medium tracking-[-0.03em] text-[#0D0E11]">
                        {modal.type === 'post-property'
                          ? 'Post a property'
                          : modal.type === 'offer'
                          ? `Invest in ${modal.offer.name}`
                          : modal.type === 'agent'
                          ? `Contact ${modal.agent.name}`
                          : modal.context
                          ? modal.context
                          : 'Book a private call'}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#7A7C82]">
                        {modal.type === 'offer'
                          ? `${modal.offer.investAmount} entry · ${modal.offer.irr} target IRR · ${modal.offer.expectedReturn} projected return.`
                          : modal.type === 'agent'
                          ? `${modal.agent.role} — ${modal.agent.specialty}`
                          : 'Share your contact details and our private desk will respond promptly.'}
                      </p>
                    </div>

                    <div>
                      <label className="block text-[12px] font-medium text-[#0D0E11] mb-1.5">
                        Full name
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[2px] focus:outline-none focus:border-[#0D0E11]"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-medium text-[#0D0E11] mb-1.5">
                        Email address
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@domain.com"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[2px] focus:outline-none focus:border-[#0D0E11]"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-medium text-[#0D0E11] mb-1.5">
                        {modal.type === 'post-property' ? 'Property address & summary' : 'Notes'}
                      </label>
                      <textarea
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Tell us what timeline, location, or budget you have in mind..."
                        className="w-full px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[2px] focus:outline-none focus:border-[#0D0E11] resize-none"
                      />
                    </div>

                    <button type="submit" className="w-full min-h-[48px] btn-ink py-3 text-[13.5px] font-medium">
                      {modal.type === 'offer'
                        ? 'Reserve allocation'
                        : modal.type === 'post-property'
                        ? 'Submit listing brief'
                        : 'Confirm request'}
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
