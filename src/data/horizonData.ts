export type ListingCategory = 'All' | 'Buy' | 'Rent' | 'Sell' | 'Villas'

export interface PropertyListing {
  id: string
  name: string
  subtitle: string
  price: number
  priceFormatted: string
  location: string
  country: string
  type: 'Villa' | 'Modern Residence' | 'Coastal Estate' | 'Eco Retreat'
  categories: ListingCategory[]
  area: number
  floors: number
  beds: number
  baths: number
  image: string
  description: string
  badge?: string
}

export interface StatItem {
  id: string
  value: number
  unit: string
  label: string
}

export interface TestimonialItem {
  id: string
  name: string
  role: string
  initials: string
  rating: string
  reviewsLabel: string
  stars: number
  quote: string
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

export const FLOW_VIDEOS = {
  heroVilla: '/videos/hero-villa.mp4',
  offerFacade: '/videos/offer-facade.mp4',
  smartCouple: '/videos/smart-couple.mp4',
}

export const HERO_NAV_LINKS = [
  { id: 'buy', label: 'Buy', href: '#featured' },
  { id: 'rent', label: 'Rent', href: '#featured' },
  { id: 'sell', label: 'Sell', href: '#about' },
  { id: 'agents', label: 'Agents', href: '#agents' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

export const LOOKING_FOR_OPTIONS = [
  'All property types',
  'Villa',
  'Modern Residence',
  'Coastal Estate',
  'Eco Retreat',
]

export const PRICE_RANGE_OPTIONS = [
  { label: 'Any price', min: 0, max: 10000000 },
  { label: '$200k – $350k', min: 200000, max: 350000 },
  { label: '$300k – $460k', min: 300000, max: 460000 },
  { label: '$400k – $550k', min: 400000, max: 550000 },
]

export const LOCATION_OPTIONS = [
  'All locations',
  'USA',
  'Caribbean',
  'Portugal',
  'Mexico',
  'Greece',
]

export const STAT_ITEMS: StatItem[] = [
  { id: 'clients', value: 8, unit: 'k', label: 'Satisfied\nClients' },
  { id: 'sold', value: 14, unit: 'k', label: 'Properties\nSold' },
  { id: 'countries', value: 16, unit: '', label: 'Countries\n& Cities' },
  { id: 'reviews', value: 26, unit: 'k', label: 'Verified\nReviews' },
]

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'serenity-tower',
    name: 'Serenity Tower',
    subtitle: 'Luxury Modern Living',
    price: 340000,
    priceFormatted: '$340,000',
    location: 'Los Angeles, USA',
    country: 'USA',
    type: 'Modern Residence',
    categories: ['All', 'Buy', 'Sell'],
    area: 300,
    floors: 1,
    beds: 4,
    baths: 3,
    image: '/assets/serenity-tower.jpg',
    description:
      'Sculptural board-formed concrete framing a cantilevered glass pavilion above the Hollywood Hills with indoor-outdoor lounge terraces.',
    badge: 'New Listing',
  },
  {
    id: 'island-retreat',
    name: 'Island Retreat',
    subtitle: 'Waterfront Glass Villa',
    price: 295000,
    priceFormatted: '$295,000',
    location: 'Exuma, Caribbean',
    country: 'Caribbean',
    type: 'Villa',
    categories: ['All', 'Buy', 'Rent', 'Villas'],
    area: 250,
    floors: 1,
    beds: 4,
    baths: 2,
    image: '/assets/island-retreat.jpg',
    description:
      'Private shoreline sanctuary with a zero-edge mirror pool and floor-to-ceiling sliding glass walls opening straight onto twilight waters.',
    badge: 'Oceanfront',
  },
  {
    id: 'mountain-lodge',
    name: 'Mountain Lodge',
    subtitle: 'Alpine Cantilever Estate',
    price: 500000,
    priceFormatted: '$500,000',
    location: 'Aspen, USA',
    country: 'USA',
    type: 'Modern Residence',
    categories: ['All', 'Buy', 'Sell'],
    area: 400,
    floors: 3,
    beds: 6,
    baths: 4,
    image: '/assets/mountain-lodge.jpg',
    description:
      'Three-level cantilevered white residence featuring panoramic alpine terraces, glass balustrades, and heated timber soffits.',
    badge: 'Featured',
  },
  {
    id: 'comporta-beach-lux',
    name: 'Comporta Beach Lux',
    subtitle: 'Coastal Retreat & Pool',
    price: 296000,
    priceFormatted: '$296,000',
    location: 'Comporta, Portugal',
    country: 'Portugal',
    type: 'Coastal Estate',
    categories: ['All', 'Rent', 'Villas'],
    area: 230,
    floors: 1,
    beds: 5,
    baths: 3,
    image: '/assets/comporta-beach.jpg',
    description:
      'Reinterpreted Atlantic coastal gables in lime-washed stucco opening onto a sunset lap pool framed by quiet umbrella pines.',
  },
  {
    id: 'tulum-eco-retreat',
    name: 'Tulum Eco Retreat',
    subtitle: 'Stone & Minimalist Villa',
    price: 450000,
    priceFormatted: '$450,000',
    location: 'Tulum, Mexico',
    country: 'Mexico',
    type: 'Eco Retreat',
    categories: ['All', 'Buy', 'Villas'],
    area: 210,
    floors: 2,
    beds: 3,
    baths: 2,
    image: '/assets/tulum-eco.jpg',
    description:
      'Hand-stacked local limestone intersects pure white minimalism, engineered for passive cross-breeze cooling and soft twilight glow.',
  },
  {
    id: 'azura-villa',
    name: 'Azura Villa',
    subtitle: 'Cycladic Terrace Suite',
    price: 470000,
    priceFormatted: '$470,000',
    location: 'Mykonos, Greece',
    country: 'Greece',
    type: 'Coastal Estate',
    categories: ['All', 'Buy', 'Rent', 'Villas'],
    area: 400,
    floors: 2,
    beds: 6,
    baths: 3,
    image: '/assets/azura-pool-day.jpg',
    description:
      'Sun-drenched Cycladic terrace centered around a sculptural monolith boulder, floating limestone stepping pads, and shaded pergola.',
    badge: 'Most Viewed',
  },
]

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'daniel-s',
    name: 'Daniel S.',
    role: 'Homeowner',
    initials: 'DS',
    rating: '5.0',
    reviewsLabel: '(200 reviews)',
    stars: 5,
    quote:
      'We found our dream home in less than two weeks. Every detail — from verified floorplans to virtual walkthroughs — felt effortless, honest, and genuinely tailored to our lifestyle.',
  },
  {
    id: 'marcus-h',
    name: 'Marcus H.',
    role: 'Property Investor',
    initials: 'MH',
    rating: '5.0',
    reviewsLabel: '(148 reviews)',
    stars: 5,
    quote:
      'Having bought and sold properties across three markets, working with Horizon Estate was a game-changer. Clear pricing, zero friction, and we closed above asking in five days.',
  },
  {
    id: 'jay-s',
    name: 'Jay Shah',
    role: 'Villa Owner',
    initials: 'JS',
    rating: '4.9',
    reviewsLabel: '(120 reviews)',
    stars: 5,
    quote:
      'Olivia guided our family through every legal step of acquiring a coastal residence abroad. Transparent timelines, rapid answers, and real peace of mind from brief to key transfer.',
  },
]

export const PRINCIPAL_ADVISOR: AgentProfile = {
  id: 'olivia-barnes',
  name: 'Olivia Barnes',
  role: 'Principal Real Estate Advisor',
  rating: '5.0',
  reviews: 120,
  phoneShort: '+1 (213) 555-...',
  phoneFull: '+1 (213) 555-0142',
  email: 'olivia.barnes@horizonestate.com',
  image: '/assets/agent-olivia.jpg',
  specialty: 'Architectural Residences & Coastal Villas',
  bio: 'Over 12 years guiding private buyers and global investors from initial brief and discreet off-market tours through transparent legal closing and key handover.',
  experience: '12+ yrs',
  closedVolume: '$184M',
  languages: 'EN · ES · FR',
}
