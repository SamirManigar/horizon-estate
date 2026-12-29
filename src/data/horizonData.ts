export type FilterTab =
  | 'Buy'
  | 'Rent'
  | 'New developments'
  | 'Commercial properties'

export interface PropertyListing {
  id: string
  name: string
  price: number
  priceFormatted: string
  location: string
  country: string
  type: 'Villa' | 'New property' | 'Residence' | 'Commercial'
  category: FilterTab[]
  area: number
  floors: number
  beds: number
  baths: number
  image: string
  description: string
  highlight?: string
}

export interface InvestmentOffer {
  id: string
  name: string
  location: string
  area: number
  floors: number
  beds: number
  baths: number
  description: string
  image: string
  investAmount: string
  investLabel: 'Invest' | 'Acquire'
  irr: string
  expectedReturn: string
}

export interface AgentProfile {
  id: string
  name: string
  role: string
  rating: string
  reviews: number
  phoneShort: string
  phoneFull: string
  email: string
  image: string
  specialty: string
  bio: string
  experience: string
  closedVolume: string
  languages: string
}

export interface ProcessStep {
  id: string
  title: string
  heading: string
  description: string
  ctaLabel: string
  image: string
  video?: string
  showFloorplan?: boolean
}

export interface KpiMetric {
  id: string
  label: string
  prefix?: string
  suffix?: string
  startValue: number
  endValue: number
  bars: number[] // exact px ratios sampled from reference frame 05_reliable_final.png
}

export const FLOW_VIDEOS: {
  heroVilla?: string
  offerFacade?: string
  smartCouple?: string
} = {
  heroVilla: '/videos/hero-villa.mp4',
  offerFacade: '/videos/offer-facade.mp4',
  smartCouple: '/videos/smart-couple.mp4',
}

export const NAV_ITEMS = [
  { label: 'Properties', hasDropdown: true, target: '#properties' },
  { label: 'Mortgage', badge: 'New', target: '#investments' },
  { label: 'Company', hasDropdown: false, target: '#how-it-works' },
  { label: 'Careers', hasDropdown: true, target: '#agents' },
  { label: 'Blog', hasDropdown: false, target: '#smart-selection' },
]

export const FILTER_TABS: FilterTab[] = [
  'Buy',
  'Rent',
  'New developments',
  'Commercial properties',
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'request',
    title: 'Request & requirements',
    heading: 'Request &\nrequirements',
    description:
      'Share your architectural preferences, timeline, and investment criteria. A senior advisor prepares a private acquisition brief within 24 hours.',
    ctaLabel: 'Start brief',
    image: '/assets/smart-villa-left.jpg',
    showFloorplan: false,
  },
  {
    id: 'selection',
    title: 'Property selection',
    heading: 'Property\nselection',
    description:
      'Agent provides a tailored list of verified listings. Includes photos, 3D tours, and offline/online viewings.',
    ctaLabel: 'Get consultation',
    image: '/assets/offer-poster.jpg',
    video: FLOW_VIDEOS.offerFacade,
    showFloorplan: true,
  },
  {
    id: 'legal',
    title: 'Legal support',
    heading: 'Legal\nsupport',
    description:
      'Dedicated cross-border counsel verifies title deed integrity, zoning compliance, escrow protections, and tax structuring before signing.',
    ctaLabel: 'Meet advisors',
    image: '/assets/serenity-tower.jpg',
    showFloorplan: true,
  },
  {
    id: 'key-transfer',
    title: 'Key transfer',
    heading: 'Key\ntransfer',
    description:
      'Seamless final closing, concierge move-in coordination, interior handover, and optional ongoing asset management from day one.',
    ctaLabel: 'Schedule handover',
    image: '/assets/couple-poster.jpg',
    video: FLOW_VIDEOS.smartCouple,
    showFloorplan: false,
  },
]

export const AGENTS: AgentProfile[] = [
  {
    id: 'olivia-barnes',
    name: 'Olivia Barnes',
    role: 'Principal real estate advisor',
    rating: '5.0',
    reviews: 120,
    phoneShort: '+1 (213) 555-...',
    phoneFull: '+1 (213) 555-0142',
    email: 'olivia.barnes@horizonestate.com',
    image: '/assets/agent-olivia.jpg',
    specialty: 'Los Angeles, Mediterranean & Coastal Architectural Homes',
    bio: 'Over a decade advising private buyers and cross-border investors on design-led residences, discreet off-market acquisitions, and turnkey coastal villas.',
    experience: '12+ yrs',
    closedVolume: '$184M',
    languages: 'EN · ES · FR',
  },
]

// Pixel-exact bar heights sampled from reference video frame 05_reliable_final.png
export const KPI_METRICS: KpiMetric[] = [
  {
    id: 'total-return',
    label: 'Total return',
    suffix: '%',
    startValue: 6,
    endValue: 19,
    bars: [45, 61, 51, 47, 55, 65, 57, 66, 44, 39],
  },
  {
    id: 'net-cashflow',
    label: 'Cumulative net cashflow',
    prefix: '$',
    startValue: 803193,
    endValue: 820000,
    bars: [16, 21, 23, 33, 37, 37, 39, 57, 66, 73],
  },
  {
    id: 'avg-irr',
    label: 'Average IRR',
    suffix: '%',
    startValue: 4,
    endValue: 14,
    bars: [16, 73, 23, 37, 34, 65, 57, 21, 36, 40],
  },
]

export const INVESTMENT_OFFERS: InvestmentOffer[] = [
  {
    id: 'azura-invest',
    name: 'Azura Villa',
    location: 'Greece/Cyclades/Mykonos',
    area: 650,
    floors: 2,
    beds: 8,
    baths: 2,
    description:
      'More than a residence — a curated living concept. Enjoy private concierge, peaceful courtyards, and custom interiors for daily life.',
    image: '/assets/azura-mykonos-dusk.jpg',
    investAmount: '$7,000',
    investLabel: 'Invest',
    irr: '10%',
    expectedReturn: '$11,275',
  },
  {
    id: 'serenity-harbor',
    name: 'Serenity Harbor',
    location: 'Italy/Tuscany/Siena',
    area: 550,
    floors: 3,
    beds: 8,
    baths: 3,
    description:
      'A tranquil retreat set amidst rolling hills, with lush gardens, a pool, and stunning countryside views, ideal for relaxation and events.',
    image: '/assets/serenity-harbor.jpg',
    investAmount: '$9,500',
    investLabel: 'Acquire',
    irr: '12%',
    expectedReturn: '$14,500',
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze Retreat',
    location: 'Spain/Andalusia/Malaga',
    area: 150,
    floors: 1,
    beds: 4,
    baths: 1,
    description:
      'A chic coastal villa offering beach access, amenities, and breathtaking ocean views, designed for an ideal seaside retreat.',
    image: '/assets/ocean-breeze.jpg',
    investAmount: '$15,000',
    investLabel: 'Invest',
    irr: '15%',
    expectedReturn: '$22,000',
  },
]

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'serenity-tower',
    name: 'Serenity Tower',
    price: 340000,
    priceFormatted: '$340,000',
    location: 'USA/California/Los Angeles',
    country: 'USA',
    type: 'New property',
    category: ['Buy', 'New developments'],
    area: 300,
    floors: 1,
    beds: 6,
    baths: 2,
    image: '/assets/serenity-tower.jpg',
    description:
      'Sculptural board-formed concrete framing a cantilevered glass pavilion above the Hollywood Hills.',
    highlight: 'Architectural edition',
  },
  {
    id: 'island-retreat',
    name: 'Island Retreat',
    price: 220000,
    priceFormatted: '$220,000',
    location: 'Caribbean/Bahamas/Exuma',
    country: 'Caribbean',
    type: 'Villa',
    category: ['Buy', 'Rent'],
    area: 250,
    floors: 1,
    beds: 4,
    baths: 1,
    image: '/assets/island-retreat.jpg',
    description:
      'Private shoreline sanctuary with zero-edge mirror pool and floor-to-ceiling sliding walls facing dusk waters.',
    highlight: 'Oceanfront',
  },
  {
    id: 'mountain-lodge',
    name: 'Mountain Lodge',
    price: 500000,
    priceFormatted: '$500,000',
    location: 'USA/Colorado/Aspen',
    country: 'USA',
    type: 'Residence',
    category: ['Buy', 'Commercial properties'],
    area: 400,
    floors: 3,
    beds: 6,
    baths: 3,
    image: '/assets/mountain-lodge.jpg',
    description:
      'Three-level cantilevered white residence with panoramic alpine terraces, glass balustrades, and heated timber soffits.',
    highlight: 'Flagship listing',
  },
  {
    id: 'comporta-beach-lux',
    name: 'Comporta Beach Lux',
    price: 296000,
    priceFormatted: '$296,000',
    location: 'Portugal/Lisbon Coast/Comporta',
    country: 'Portugal',
    type: 'Villa',
    category: ['Buy', 'Rent', 'New developments'],
    area: 230,
    floors: 1,
    beds: 6,
    baths: 3,
    image: '/assets/comporta-beach.jpg',
    description:
      'Reinterpreted Atlantic fisherman gables in lime-washed stucco opening onto a sunset lap pool framed by umbrella pines.',
  },
  {
    id: 'tulum-eco-retreat',
    name: 'Tulum Eco Retreat',
    price: 450000,
    priceFormatted: '$450,000',
    location: 'Mexico/Yucatan/Tulum',
    country: 'Mexico',
    type: 'New property',
    category: ['Buy', 'New developments'],
    area: 150,
    floors: 1,
    beds: 3,
    baths: 1,
    image: '/assets/tulum-eco.jpg',
    description:
      'Hand-stacked local limestone intersects pure white minimalism, designed for passive cross-breeze cooling and soft twilight glow.',
  },
  {
    id: 'azura-villa-grid',
    name: 'Azura Villa',
    price: 470000,
    priceFormatted: '$470,000',
    location: 'Greece/Cyclades/Mykonos',
    country: 'Greece',
    type: 'Villa',
    category: ['Buy', 'Rent', 'Commercial properties'],
    area: 400,
    floors: 2,
    beds: 6,
    baths: 2,
    image: '/assets/azura-pool-day.jpg',
    description:
      'Sun-drenched Cycladic terrace centered around a sculptural monolith boulder, floating limestone stepping pads, and shaded pergola.',
    highlight: 'Most viewed',
  },
]

export const COUNTRY_OPTIONS = [
  'All countries',
  'USA',
  'Caribbean',
  'Portugal',
  'Mexico',
  'Greece',
]

export const TYPE_OPTIONS = [
  'New property',
  'All types',
  'Villa',
  'Residence',
]

export const PRICE_OPTIONS = [
  { label: '$280,000–$500,000', min: 280000, max: 500000 },
  { label: 'All prices', min: 0, max: 10000000 },
  { label: '$200,000–$350,000', min: 200000, max: 350000 },
  { label: '$350,000–$550,000', min: 350000, max: 550000 },
]

export const SIZE_OPTIONS = [
  { label: 'All sizes (m²)', min: 0, max: 10000 },
  { label: '150–250 m²', min: 150, max: 250 },
  { label: '250–350 m²', min: 250, max: 350 },
  { label: '350+ m²', min: 350, max: 10000 },
]
