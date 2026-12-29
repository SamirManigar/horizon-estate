import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Plus, Minus, Trash2, Check, Heart, SlidersHorizontal } from 'lucide-react'
import {
  COUNTRY_OPTIONS,
  FILTER_TABS,
  PRICE_OPTIONS,
  PROPERTIES,
  SIZE_OPTIONS,
  TYPE_OPTIONS,
  type FilterTab,
  type PropertyListing,
} from '../data/horizonData'
import { MediaFrame } from './MediaFrame'
import { PropertySpecs } from './Icons'

interface FilterAndGridSectionProps {
  onSelectProperty: (property: PropertyListing) => void
  onToast?: (msg: string) => void
}

interface CustomSelectProps {
  id: string
  ariaLabel: string
  value: string
  options: string[]
  isOpen: boolean
  onToggle: (id: string) => void
  onChange: (value: string) => void
  tabular?: boolean
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  ariaLabel,
  value,
  options,
  isOpen,
  onToggle,
  onChange,
  tabular = false,
}) => (
  <div className="relative">
    <button
      type="button"
      aria-label={ariaLabel}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      onClick={() => onToggle(id)}
      className={`w-full min-h-[44px] flex items-center justify-between gap-2 bg-white border rounded-[2px] px-3.5 py-2.5 text-[12.5px] text-[#0D0E11] transition-colors ${
        isOpen ? 'border-[#0D0E11]' : 'border-[#E5E5E5] hover:border-[#C8CAD0]'
      } ${tabular ? 'tabular-nums' : ''}`}
    >
      <span className="truncate">{value}</span>
      <ChevronDown
        className={`w-3.5 h-3.5 shrink-0 text-[#7A7C82] transition-transform duration-200 ${
          isOpen ? 'rotate-180 text-[#0D0E11]' : ''
        }`}
      />
    </button>

    <AnimatePresence>
      {isOpen && (
        <motion.ul
          role="listbox"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#E5E5E5] rounded-[2px] shadow-[0_14px_34px_-12px_rgba(13,14,17,0.16)] py-1 z-30 max-h-60 overflow-y-auto"
        >
          {options.map((opt) => {
            const selected = opt === value
            return (
              <li key={opt} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => onChange(opt)}
                  className={`w-full min-h-[40px] px-3.5 py-2 text-left text-[12.5px] flex items-center justify-between transition-colors ${
                    tabular ? 'tabular-nums' : ''
                  } ${
                    selected
                      ? 'bg-[#F8F8F8] text-[#0D0E11] font-medium'
                      : 'text-[#4E5158] hover:bg-[#F8F8F8] hover:text-[#0D0E11]'
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {selected && <Check className="w-3.5 h-3.5 text-[#0D0E11] shrink-0" />}
                </button>
              </li>
            )
          })}
        </motion.ul>
      )}
    </AnimatePresence>
  </div>
)

export const FilterAndGridSection: React.FC<FilterAndGridSectionProps> = ({
  onSelectProperty,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('Buy')
  const [country, setCountry] = useState('All countries')
  const [propType, setPropType] = useState('New property')
  const [priceLabel, setPriceLabel] = useState('$280,000–$500,000')
  const [sizeLabel, setSizeLabel] = useState('All sizes (m²)')
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [showMore, setShowMore] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [minBeds, setMinBeds] = useState(0)
  const [minFloors, setMinFloors] = useState(0)
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [filtersApplied, setFiltersApplied] = useState(false)
  const filterBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const activeFilterCount =
    (country !== 'All countries' ? 1 : 0) +
    (propType !== 'All types' && propType !== 'New property' ? 1 : 0) +
    (priceLabel !== 'All prices' && priceLabel !== '$280,000–$500,000' ? 1 : 0) +
    (sizeLabel !== 'All sizes (m²)' ? 1 : 0) +
    (minBeds > 0 ? 1 : 0) +
    (minFloors > 0 ? 1 : 0)

  const filteredProperties = useMemo(() => {
    let list = PROPERTIES

    if (savedOnly) {
      list = list.filter((p) => savedIds.includes(p.id))
    }

    if (!filtersApplied) return list

    const priceRange =
      PRICE_OPTIONS.find((p) => p.label === priceLabel) ?? PRICE_OPTIONS[1]
    const sizeRange =
      SIZE_OPTIONS.find((s) => s.label === sizeLabel) ?? SIZE_OPTIONS[0]

    return list.filter((p) => {
      if (activeTab !== 'Buy' && !p.category.includes(activeTab)) return false
      if (country !== 'All countries' && p.country !== country) return false
      if (
        propType !== 'All types' &&
        propType !== 'New property' &&
        p.type !== propType
      ) {
        return false
      }
      if (p.price < priceRange.min || p.price > priceRange.max) return false
      if (p.area < sizeRange.min || p.area > sizeRange.max) return false
      if (minBeds > 0 && p.beds < minBeds) return false
      if (minFloors > 0 && p.floors < minFloors) return false
      return true
    })
  }, [
    activeTab,
    country,
    propType,
    priceLabel,
    sizeLabel,
    minBeds,
    minFloors,
    filtersApplied,
    savedOnly,
    savedIds,
  ])

  const toggleSave = (e: React.MouseEvent, property: PropertyListing) => {
    e.stopPropagation()
    const exists = savedIds.includes(property.id)
    setSavedIds((prev) =>
      exists ? prev.filter((id) => id !== property.id) : [...prev, property.id]
    )
    onToast?.(exists ? `Removed ${property.name} from saved` : `Saved ${property.name}`)
  }

  const handleClear = () => {
    setActiveTab('Buy')
    setCountry('All countries')
    setPropType('All types')
    setPriceLabel('All prices')
    setSizeLabel('All sizes (m²)')
    setMinBeds(0)
    setMinFloors(0)
    setSavedOnly(false)
    setFiltersApplied(false)
  }

  return (
    <section id="properties" className="bg-[#F8F8F8] py-14 md:py-24 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start mb-8 md:mb-12">
          <div className="md:col-span-7">
            <h2 className="font-medium tracking-[-0.03em] leading-[1.08] text-[#0D0E11] text-[30px] sm:text-[38px] lg:text-[46px]">
              We help you find the
              <br />
              home that will be yours
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pt-2">
            <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-[#7A7C82] md:text-[#9A9CA1] max-w-[300px]">
              Our projects are about harmony, style and care that everyone lives in
              what is really important to them.
            </p>
          </div>
        </div>

        {/* Tabbed Filter Bar */}
        <div className="mb-10 md:mb-14">
          <div className="flex items-end gap-1.5 overflow-x-auto no-scrollbar touch-scroll-x -mx-5 px-5 sm:mx-0 sm:px-0">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab)
                    setFiltersApplied(true)
                  }}
                  className={`relative shrink-0 px-4 sm:px-6 md:px-7 py-2.5 min-h-[42px] text-[12px] font-medium whitespace-nowrap rounded-t-[2px] transition-colors ${
                    isActive
                      ? 'bg-white text-[#0D0E11]'
                      : 'bg-[#EAEAEA] text-[#5F6268] hover:bg-[#E1E1E1]'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>

          <div
            ref={filterBarRef}
            className="bg-white p-4 md:p-5 rounded-b-[2px] rounded-tr-[2px] shadow-[0_1px_2px_rgba(13,14,17,0.03)]"
          >
            {/* Mobile compact filter toggle bar */}
            <div className="sm:hidden flex items-center justify-between gap-2 mb-1">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="flex-1 min-h-[44px] px-3.5 border border-[#E5E5E5] rounded-[2px] flex items-center justify-between text-[12.5px] font-medium text-[#0D0E11]"
              >
                <span className="inline-flex items-center gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A7C82]" />
                  {mobileFiltersOpen ? 'Hide filters' : 'Refine search'}
                </span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] bg-[#0D0E11] text-white rounded-[2px] tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFiltersApplied(true)
                  setMobileFiltersOpen(false)
                }}
                className="min-h-[44px] btn-ink px-4 text-[12.5px] font-medium shrink-0"
              >
                Show ({filteredProperties.length})
              </button>
            </div>

            {/* Filter controls: always visible on sm+, collapsible on mobile */}
            <div className={`${mobileFiltersOpen ? 'block pt-3' : 'hidden'} sm:block`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <CustomSelect
                  id="country"
                  ariaLabel="Country"
                  value={country}
                  options={COUNTRY_OPTIONS}
                  isOpen={openMenu === 'country'}
                  onToggle={(id) => setOpenMenu((m) => (m === id ? null : id))}
                  onChange={(val) => {
                    setCountry(val)
                    setFiltersApplied(true)
                    setOpenMenu(null)
                  }}
                />
                <CustomSelect
                  id="type"
                  ariaLabel="Property type"
                  value={propType}
                  options={TYPE_OPTIONS}
                  isOpen={openMenu === 'type'}
                  onToggle={(id) => setOpenMenu((m) => (m === id ? null : id))}
                  onChange={(val) => {
                    setPropType(val)
                    setFiltersApplied(true)
                    setOpenMenu(null)
                  }}
                />
                <CustomSelect
                  id="price"
                  ariaLabel="Price range"
                  value={priceLabel}
                  options={PRICE_OPTIONS.map((p) => p.label)}
                  isOpen={openMenu === 'price'}
                  onToggle={(id) => setOpenMenu((m) => (m === id ? null : id))}
                  onChange={(val) => {
                    setPriceLabel(val)
                    setFiltersApplied(true)
                    setOpenMenu(null)
                  }}
                  tabular
                />
                <CustomSelect
                  id="size"
                  ariaLabel="Property size"
                  value={sizeLabel}
                  options={SIZE_OPTIONS.map((s) => s.label)}
                  isOpen={openMenu === 'size'}
                  onToggle={(id) => setOpenMenu((m) => (m === id ? null : id))}
                  onChange={(val) => {
                    setSizeLabel(val)
                    setFiltersApplied(true)
                    setOpenMenu(null)
                  }}
                  tabular
                />
              </div>

              <AnimatePresence initial={false}>
                {showMore && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-[#F0F0F0] flex flex-wrap items-center gap-4">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#7A7C82]">
                        <span>Bedrooms:</span>
                        {[0, 3, 4, 6].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => {
                              setMinBeds(n)
                              setFiltersApplied(true)
                            }}
                            className={`min-h-[34px] px-3 py-1 rounded-[2px] border text-[11.5px] transition-colors ${
                              minBeds === n
                                ? 'border-[#0D0E11] bg-[#0D0E11] text-white'
                                : 'border-[#E5E5E5] text-[#0D0E11] hover:border-[#0D0E11]'
                            }`}
                          >
                            {n === 0 ? 'Any' : `${n}+`}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#7A7C82]">
                        <span>Floors:</span>
                        {[0, 1, 2, 3].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => {
                              setMinFloors(n)
                              setFiltersApplied(true)
                            }}
                            className={`min-h-[34px] px-3 py-1 rounded-[2px] border text-[11.5px] transition-colors ${
                              minFloors === n
                                ? 'border-[#0D0E11] bg-[#0D0E11] text-white'
                                : 'border-[#E5E5E5] text-[#0D0E11] hover:border-[#0D0E11]'
                            }`}
                          >
                            {n === 0 ? 'Any' : `${n}+`}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowMore((v) => !v)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0D0E11] hover:opacity-70 transition-opacity"
                >
                  {showMore ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  More options
                </button>

                <div className="flex items-center gap-3 sm:gap-4 ml-auto">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="min-h-[38px] inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0D0E11]/75 hover:text-[#0D0E11] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear filters
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFiltersApplied(true)
                      setMobileFiltersOpen(false)
                    }}
                    className="btn-ink min-h-[42px] px-5 text-[12.5px] font-medium"
                  >
                    Show properties
                    {filtersApplied ? ` (${filteredProperties.length})` : ''}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* New Properties Grid */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 md:mb-6">
            <h3 className="text-[22px] md:text-[26px] font-medium tracking-[-0.025em] text-[#0D0E11]">
              New properties
            </h3>

            <div className="flex items-center gap-3">
              {savedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSavedOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-[2px] border transition-colors ${
                    savedOnly
                      ? 'bg-[#0D0E11] text-white border-[#0D0E11]'
                      : 'bg-white text-[#0D0E11] border-[#E5E5E5]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`} />
                  Saved ({savedIds.length})
                </button>
              )}

              {(filtersApplied || savedOnly) && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-[12px] text-[#7A7C82] hover:text-[#0D0E11] underline underline-offset-4"
                >
                  Reset ({filteredProperties.length} of {PROPERTIES.length})
                </button>
              )}
            </div>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="bg-white border border-[#E5E5E5] rounded-[2px] py-14 px-6 text-center">
              <p className="text-[15px] font-medium text-[#0D0E11]">
                No properties match those filters yet.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="mt-4 btn-ink min-h-[44px] px-5 text-[12.5px] font-medium"
              >
                Show all listings
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {filteredProperties.map((property, idx) => {
                const isSaved = savedIds.includes(property.id)
                return (
                  <motion.article
                    key={property.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.5,
                      delay: (idx % 3) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => onSelectProperty(property)}
                    className="group bg-white cursor-pointer border border-[#F0F0F0] sm:border-transparent transition-shadow duration-300 hover:shadow-[0_12px_30px_-12px_rgba(13,14,17,0.12)] active:scale-[0.995]"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-[1/0.92] w-full overflow-hidden bg-[#EAEAEA]">
                      <MediaFrame
                        image={property.image}
                        alt={property.name}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                        ambient="none"
                      />

                      {property.highlight && (
                        <span className="absolute left-3 top-3 px-2.5 py-1 bg-white/92 backdrop-blur-sm text-[10.5px] font-medium text-[#0D0E11] rounded-[2px]">
                          {property.highlight}
                        </span>
                      )}

                      <button
                        type="button"
                        aria-label={isSaved ? `Remove ${property.name} from saved` : `Save ${property.name}`}
                        onClick={(e) => toggleSave(e, property)}
                        className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/92 backdrop-blur-sm flex items-center justify-center text-[#0D0E11] shadow-sm transition-transform active:scale-90"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isSaved ? 'fill-[#0D0E11] text-[#0D0E11]' : 'text-[#0D0E11]'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="p-4 sm:p-[18px]">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-[15px] font-medium text-[#0D0E11] tracking-[-0.015em]">
                          {property.name}
                        </h4>
                        <span className="text-[15px] font-medium text-[#0D0E11] tabular-nums">
                          {property.priceFormatted}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#7A7C82] mt-1">{property.location}</p>
                      <div className="mt-3.5 pt-3 border-t border-[#F2F2F2]">
                        <PropertySpecs
                          area={property.area}
                          floors={property.floors}
                          beds={property.beds}
                          baths={property.baths}
                        />
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
