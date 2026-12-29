import React from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { INVESTMENT_OFFERS, type InvestmentOffer } from '../data/horizonData'
import { MediaFrame } from './MediaFrame'
import { PropertySpecs } from './Icons'

interface InvestmentOffersSectionProps {
  onBookOffer: (offer: InvestmentOffer) => void
  onDownloadBrochure: (offer: InvestmentOffer) => void
}

export const InvestmentOffersSection: React.FC<InvestmentOffersSectionProps> = ({
  onBookOffer,
  onDownloadBrochure,
}) => {
  return (
    <section id="investments" className="bg-[#F8F8F8] py-14 md:py-24 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <h2 className="font-medium tracking-[-0.03em] text-[#0D0E11] mb-7 md:mb-10 text-[28px] sm:text-[34px] lg:text-[38px]">
          Offers for investments
        </h2>

        <div className="space-y-5 md:space-y-6">
          {INVESTMENT_OFFERS.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-[#F0F0F0] lg:border-transparent transition-shadow duration-300 hover:shadow-[0_14px_34px_-14px_rgba(13,14,17,0.1)]"
            >
              {/* Photo top on mobile, left on desktop */}
              <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto lg:h-[268px] overflow-hidden bg-[#EAEAEA]">
                <MediaFrame
                  image={offer.image}
                  alt={offer.name}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  ambient="none"
                />
              </div>

              {/* Financial strip ordered nicely above actions on mobile */}
              <div className="order-3 lg:order-2 lg:col-span-5 p-5 sm:p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <h3 className="text-[19px] md:text-[20px] font-medium text-[#0D0E11] tracking-[-0.02em]">
                    {offer.name}
                  </h3>
                  <p className="text-[11.5px] text-[#7A7C82] mt-1">{offer.location}</p>

                  <PropertySpecs
                    area={offer.area}
                    floors={offer.floors}
                    beds={offer.beds}
                    baths={offer.baths}
                    className="mt-3.5"
                  />

                  <p className="mt-3.5 text-[13px] leading-[1.58] text-[#4E5158] max-w-[400px]">
                    {offer.description}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onBookOffer(offer)}
                    className="min-h-[44px] btn-ink px-5 text-[12.5px] font-medium"
                  >
                    Book now
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadBrochure(offer)}
                    className="min-h-[44px] btn-outline-editorial px-4 text-[12.5px] font-medium inline-flex items-center justify-center gap-2"
                  >
                    <span>Brochure</span>
                    <Download className="w-3.5 h-3.5 text-[#7A7C82]" />
                  </button>
                </div>
              </div>

              {/* Right financial stack / compact 3-col strip on mobile */}
              <div className="order-2 lg:order-3 lg:col-span-3 px-5 py-4 lg:p-7 grid grid-cols-3 lg:flex lg:flex-col justify-between lg:justify-center gap-2 lg:gap-4 border-b lg:border-b-0 lg:border-l border-[#F2F2F2] bg-[#FCFCFC] lg:bg-white tabular-nums">
                <div>
                  <div className="text-[19px] sm:text-[24px] md:text-[28px] font-medium tracking-[-0.025em] leading-none text-[#0D0E11]">
                    {offer.investAmount}
                  </div>
                  <div className="text-[11px] text-[#9A9CA1] mt-1">{offer.investLabel}</div>
                </div>
                <div className="border-x lg:border-x-0 border-[#EFEFEF] px-3 lg:px-0">
                  <div className="text-[19px] sm:text-[22px] md:text-[25px] font-medium tracking-[-0.025em] leading-none text-[#0D0E11]">
                    {offer.irr}
                  </div>
                  <div className="text-[11px] text-[#9A9CA1] mt-1">IRR</div>
                </div>
                <div className="pl-2 lg:pl-0">
                  <div className="text-[19px] sm:text-[22px] md:text-[25px] font-medium tracking-[-0.025em] leading-none text-[#0D0E11]">
                    {offer.expectedReturn}
                  </div>
                  <div className="text-[11px] text-[#9A9CA1] mt-1">Return</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
