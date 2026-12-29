import React from 'react'

export const HorizonLogo: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className = '',
}) => (
  <span
    className={`inline-flex flex-col leading-[0.88] font-bold tracking-[-0.03em] text-[#0D0E11] select-none ${
      compact ? 'text-[10px]' : 'text-[13px]'
    } ${className}`}
  >
    <span>HORIZON</span>
    <span>ESTATE</span>
  </span>
)

export const AreaIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className={className}>
    <rect x="2.2" y="2.2" width="11.6" height="11.6" rx="0.8" />
    <path d="M2.2 6.8H7.5V2.2M7.5 13.8V10.5H13.8" />
  </svg>
)

export const FloorIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className={className}>
    <path d="M2.5 13.5H13.5M4.5 13.5V9.5H7.5V6.5H10.5V3.5H13.5" strokeLinecap="square" />
  </svg>
)

export const BedIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className={className}>
    <path d="M2 12.5V6.5M14 12.5V8.5C14 7.7 13.3 7 12.5 7H2M2 10.5H14M4 7V5.2C4 4.5 4.5 4 5.2 4H7.2C7.9 4 8.4 4.5 8.4 5.2V7" />
  </svg>
)

export const BathIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className={className}>
    <path d="M2 8.5H14V10.5C14 12.2 12.7 13.5 11 13.5H5C3.3 13.5 2 12.2 2 10.5V8.5Z" />
    <path d="M3.5 8.5V4.8C3.5 3.8 4.3 3 5.3 3C6 3 6.6 3.4 6.9 4" />
    <path d="M4.5 13.5L3.8 14.5M11.5 13.5L12.2 14.5" />
  </svg>
)

export const PropertySpecs: React.FC<{
  area: number
  floors: number
  beds: number
  baths: number
  className?: string
}> = ({ area, floors, beds, baths, className = '' }) => (
  <div className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#7A7C82] tabular-nums ${className}`}>
    <span className="inline-flex items-center gap-1.5">
      <AreaIcon className="w-3.5 h-3.5 text-[#9A9CA1]" />
      {area} m²
    </span>
    <span className="inline-flex items-center gap-1.5">
      <FloorIcon className="w-3.5 h-3.5 text-[#9A9CA1]" />
      {floors} {floors === 1 ? 'floor' : 'floors'}
    </span>
    <span className="inline-flex items-center gap-1.5">
      <BedIcon className="w-3.5 h-3.5 text-[#9A9CA1]" />
      {beds} beds
    </span>
    <span className="inline-flex items-center gap-1.5">
      <BathIcon className="w-3.5 h-3.5 text-[#9A9CA1]" />
      {baths} {baths === 1 ? 'bath' : 'baths'}
    </span>
  </div>
)
