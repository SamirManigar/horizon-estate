import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Maximize2, Layers, BedDouble, Bath, RotateCcw } from 'lucide-react'
import {
  PRICE_RANGE_OPTIONS,
  PROPERTIES,
  type ListingCategory,
  type PropertyListing,
} from '../data/horizonData'
import type { HeroSearchFilters } from './HeroSection'

interface FeaturedHomesSectionProps {
  activeCategory: ListingCategory | 'Saved'
  onSelectCategory: (cat: ListingCategory | 'Saved') => void
  searchFilters: HeroSearchFilters
  onResetFilters: () => void
  savedIds: string[]
  onToggleSave: (e: React.MouseEvent, property: PropertyListing) => void
  onSelectProperty: (property: PropertyListing) => void
}

const FILTER_PILLS: (ListingCategory | 'Saved')[] = ['All', 'Buy', 'Rent', 'Villas', 'Saved']

export const FeaturedHomesSection: React.FC<FeaturedHomesSectionProps> = ({
  activeCategory,
  onSelectCategory,
  searchFilters,
  onResetFilters,
  savedIds,
  onToggleSave,
  onSelectProperty,
}) => {
  const priceRange =
    PRICE_RANGE_OPTIONS.find((p) => p.label === searchFilters.priceLabel) ??
    PRICE_RANGE_OPTIONS[0]

  const filtered = PROPERTIES.filter((p) => {
    if (activeCategory === 'Saved') {
      if (!savedIds.includes(p.id)) return false
    } else if (activeCategory !== 'All' && !p.categories.includes(activeCategory)) {
      return false
    }
    if (searchFilters.type !== 'All property types' && p.type !== searchFilters.type) {
      return false
    }
    if (searchFilters.location !== 'All locations' && p.country !== searchFilters.location) {
      return false
    }
    if (p.price < priceRange.min || p.price > priceRange.max) {
      return false
    }
    return true
  })

  const hasActiveSearch =
    activeCategory !== 'All' ||
    searchFilters.type !== 'All property types' ||
    searchFilters.location !== 'All locations' ||
    searchFilters.priceLabel !== 'Any price'

  return (
    <section
      id="featured"
      className="bg-[#FAFAFA] py-16 sm:py-20 md:py-24 scroll-mt-6 border-t border-[#F1F2F4]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Split Header matching frame 04_featured_homes.png */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <h2 className="tracking-[-0.035em] leading-[1.06] text-[32px] sm:text-[40px] md:text-[44px]">
              <span className="font-normal text-[#8C9096] block">Discover</span>
              <span className="font-bold text-[#0D0E11] block">Featured Homes</span>
            </h2>
          </div>

          <p className="text-[13px] leading-[1.6] text-[#767A82] max-w-[380px]">
            Each listing offers unique architectural character, verified quality, and
            prime locations for an elevated living experience.
          </p>
        </div>

        {/* Clean interactive filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar touch-scroll-x py-0.5 max-w-full">
            {FILTER_PILLS.map((pill) => {
              const isActive = activeCategory === pill
              const label = pill === 'Saved' ? `Saved (${savedIds.length})` : pill
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => onSelectCategory(pill)}
                  className={`shrink-0 min-h-[36px] sm:min-h-[38px] px-3 sm:px-4 rounded-full text-[11.5px] sm:text-[12.5px] font-medium transition-all border ${
                    isActive
                      ? 'bg-[#141414] text-white border-[#141414]'
                      : 'bg-white text-[#4E5158] border-[#E6E8EB] hover:border-[#141414]'
                  }`}
                >
                  {pill === 'Saved' && (
                    <Heart className={`inline w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1 -mt-0.5 ${isActive ? 'fill-[#00E02E] text-[#00E02E]' : ''}`} />
                  )}
                  {label}
                </button>
              )
            })}
          </div>

          {hasActiveSearch && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0D0E11] hover:text-[#00A822] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset filters ({filtered.length})
            </button>
          )}
        </div>

        {/* 3x2 Rounded Architectural Property Card Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-[22px] border border-[#E6E8EB] py-16 px-6 text-center">
            <p className="text-[16px] font-semibold text-[#0D0E11]">
              {activeCategory === 'Saved'
                ? 'No saved homes yet.'
                : 'No properties match your current filter.'}
            </p>
            <p className="mt-1.5 text-[13px] text-[#767A82]">
              {activeCategory === 'Saved'
                ? 'Tap the heart icon on any listing to save it here.'
                : 'Try clearing one of your search filters to explore all curated homes.'}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 btn-neon rounded-full px-6 py-2.5 text-[13px] font-semibold"
            >
              Show all homes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((property, idx) => {
              const isSaved = savedIds.includes(property.id)
              return (
                <motion.article
                  key={property.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 3) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => onSelectProperty(property)}
                  className="group bg-white rounded-[20px] p-3.5 border border-[#ECEEF0] cursor-pointer transition-all duration-300 hover:shadow-[0_18px_42px_-20px_rgba(13,14,17,0.18)] hover:-translate-y-1 active:scale-[0.99]"
                >
                  {/* Inset Rounded Photo */}
                  <div className="relative aspect-[16/10.5] w-full rounded-[14px] overflow-hidden bg-[#ECEEF0]">
                    <img
                      src={property.image}
                      alt={property.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />

                    {property.badge && (
                      <span className="absolute left-2.5 top-2.5 px-2.5 py-1 rounded-full bg-[#141414]/82 backdrop-blur-sm text-white text-[10.5px] font-medium">
                        {property.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      aria-label={isSaved ? `Remove ${property.name} from saved` : `Save ${property.name}`}
                      onClick={(e) => onToggleSave(e, property)}
                      className="absolute right-2.5 top-2.5 w-9 h-9 rounded-full bg-white/92 backdrop-blur-sm flex items-center justify-center shadow-sm transition-transform active:scale-90"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isSaved ? 'fill-[#00E02E] text-[#00E02E]' : 'text-[#0D0E11]'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Meta Row with Hairline Vertical Price Divider matching 04_featured_homes.png */}
                  <div className="px-1 pt-4 pb-1">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-semibold text-[#0D0E11] tracking-[-0.015em] truncate">
                          {property.name}
                        </h3>
                        <p className="text-[12px] text-[#8C9096] mt-0.5 truncate">
                          {property.subtitle}
                        </p>
                      </div>

                      <div className="pl-3.5 border-l border-[#E6E8EB] shrink-0 text-right">
                        <span className="text-[16px] font-semibold text-[#0D0E11] tabular-nums">
                          {property.priceFormatted}
                        </span>
                        <span className="block text-[10px] text-[#8C9096] truncate">
                          {property.country}
                        </span>
                      </div>
                    </div>

                    {/* Dot-separated spec strip */}
                    <div className="mt-3.5 pt-3 border-t border-[#F2F3F5] flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#767A82] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="w-3 h-3 text-[#9AA0A6]" />
                        {property.area} m²
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-3 h-3 text-[#9AA0A6]" />
                        {property.floors}F
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="w-3 h-3 text-[#9AA0A6]" />
                        {property.beds} Beds
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Bath className="w-3 h-3 text-[#9AA0A6]" />
                        {property.baths} Baths
                      </span>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
