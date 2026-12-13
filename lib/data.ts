import { PPF_FROM_PRICE, CERAMIC_FROM_PRICE, TINT_FROM_PRICE, PPF, CERAMIC, TINT, type ServiceOption } from './pricing'

/** A package card's price range, read from the calculator so the two can never disagree. */
const range = (o: ServiceOption) => ({ price: Math.min(...Object.values(o.prices)), priceMax: Math.max(...Object.values(o.prices)) })
import { ALL_NAMED_TOWNS } from './serviceArea'

export interface PackageItem {
  id: string
  name: string
  tagline: string
  /** The lowest class's price — the "from" on the card. */
  price: number
  /** The highest class's price, for the structured data. */
  priceMax?: number
  description: string
  inclusions: string[]
  image: string
  imageAlt: string
  featured: boolean
}

export interface FeatureRow {
  label: string
  included: boolean[]
}

export type ServiceId = 'ppf' | 'ceramic' | 'window-tint'

export interface BlogArticle {
  slug: string
  category: string
  /** The service page this article belongs to, so its CTA points at the page that owns the topic. */
  service: ServiceId
  /** The H1. Can be as long as the article needs. */
  title: string
  /**
   * The <title> tag, when `title` plus the site suffix would run past 65
   * characters and get cut off in search results. See articleTitleTag().
   */
  seoTitle?: string
  excerpt: string
  /** 70–160 characters; scripts/check-meta.mjs fails the build outside that. */
  metaDescription: string
  readTime: string
  date: string
  image: string
  imageAlt: string
  content: string[]
}

/**
 * Every article is published under the founder of HAUT. His Person entity lives
 * on the brand site; the studio's Article markup points at that @id rather than
 * declaring a second, disconnected Vadim Nedelenko.
 */
export const ARTICLE_AUTHOR = {
  name: 'Vadim Nedelenko',
  jobTitle: 'Founder, HAUT',
  url: 'https://haut-usa.com/about-us/vadim-nedelenko',
  id: 'https://haut-usa.com/about-us/vadim-nedelenko#person',
} as const

const TITLE_SUFFIX = ' | HAUT Flagship Studio'

/** The <title> for an article: the suffix when it fits in 65 characters, else the short title alone. */
export function articleTitleTag(article: BlogArticle): string {
  const base = article.seoTitle ?? article.title
  return (base + TITLE_SUFFIX).length <= 65 ? base + TITLE_SUFFIX : base
}

export interface ClientReview {
  id: number
  name: string
  vehicle: string
  rating: number
  text: string
  /** Human-readable month shown on the review card. */
  date: string
  /** Same month in ISO form, for Review structured data. */
  datePublished: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface WorkGalleryItem {
  id: string
  image: string
  imageAlt: string
  vehicle: string
  service: 'PPF' | 'Ceramic Coating' | 'Window Tint' | 'PPF + Ceramic'
}

export interface VideoTestimonialItem {
  id: string
  video: string
  poster: string
  posterAlt: string
  name: string
  vehicle: string
  service: 'PPF' | 'Ceramic Coating' | 'Window Tint' | 'PPF + Ceramic'
  hook: string
  orientation: 'portrait' | 'landscape'
}

export const STUDIO = {
  name: 'HAUT Flagship Studio',
  // The registered company that runs the studio, exactly as in the New Jersey
  // corporate registry. Google Business Profile checks this against the
  // profile's legal name; "HAUT Flagship Studio" is not a registered alternate
  // name, so the site says "operated by", never "d/b/a".
  legalName: 'HAUT Protection Film Inc.',
  phone: '+1 (201) 201-0170',
  phoneHref: 'tel:+12012010170',
  address: '361 NJ-17, Hackensack, NJ 07601',
  mapsHref: 'https://maps.app.goo.gl/XTmE5NDHpzPsf16Y7',
  hours: 'Mon–Fri 10AM–7PM',
  // Exact coordinates from the verified Google Business Profile listing (resolved
  // from mapsHref) — precise pin location, independent of free-embed geocoding.
  lat: 40.8773629,
  lng: -74.0652157,
}

/**
 * The studio's own profiles — not the brand's (@haut_usa and its Facebook page
 * are haut-usa.com's). Shown in the footer, and the LocalBusiness schema's
 * sameAs is built from this list, so a profile is linked visibly and claimed
 * together. Facebook is linked by its numeric page ID from Meta Business Suite,
 * which survives a change of the page's username. The studio has no TikTok.
 */
export const STUDIO_SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/hautflagshipstudio/' },
  { label: 'Facebook', href: 'https://www.facebook.com/1411325428720081' },
] as const

export const PPF_PACKAGES: PackageItem[] = [
  {
    id: 'front-end',
    name: 'Front End Protection',
    tagline: 'Primary Impact Zone Defense',
    ...range(PPF.frontEnd),
    description:
      "Self-healing optical film applied to the primary impact zone — full bumper, full hood, full fenders, mirrors, and headlights. HAUT Precision Scan patterns are cut to your vehicle's exact contours with zero-blade contact. Best for daily drivers protecting against 90% of highway stone chips.",
    inclusions: [
      'Full Front Bumper',
      'Full Hood Panel',
      'Full Fenders (pair)',
      'Side Mirrors',
      'Headlights & Fog Lights',
      'Self-Healing Film + 10-Year Warranty',
    ],
    image: '/assets/ffront-end-package.webp',
    imageAlt: 'Front End Protection PPF coverage — bumper, hood, fenders',
    featured: false,
  },
  {
    id: 'highway',
    name: 'Highway & Track Package',
    tagline: 'Full Perimeter + Track Defense',
    ...range(PPF.highway),
    description:
      'Everything in Front End Protection, plus rocker panels, A-pillars, full roof leading edge, and rear wheel splash arches for the debris and tire spray that catch up with a car at speed. Same self-healing optical film, same zero-blade HAUT Precision Scan cut. Best for sports cars, lowered vehicles, and frequent freeway commuters.',
    inclusions: [
      'Everything in Front End Protection',
      'Rocker Panels (pair)',
      'A-Pillars',
      'Full Roof Leading Edge',
      'Rear Wheel Splash Arches',
      'Self-Healing Film + 10-Year Warranty',
    ],
    image: '/assets/highway-package.webp',
    imageAlt: 'Highway & Track Package PPF coverage — full perimeter package',
    featured: true,
  },
  {
    id: 'full-vehicle',
    name: 'Full Body Armor',
    tagline: '100% Exterior Coverage',
    ...range(PPF.fullBody),
    description:
      'Complete exterior coverage of every painted panel, carbon fiber component, door jamb, and sill — cut panel-for-panel from HAUT Precision Scan patterns with zero on-car cutting. Best for exotics, supercars, new vehicle deliveries, and matte/satin conversions.',
    inclusions: [
      '100% Painted Panel Coverage',
      'Carbon Fiber Components',
      'Door Jambs & Sills',
      'All Body Panels + Roof',
      'Self-Healing Film + 10-Year Warranty',
    ],
    image: '/assets/full-package.webp',
    imageAlt: 'Full Body Armor PPF wrap — complete body protection',
    featured: false,
  },
]

export const CERAMIC_PACKAGE: PackageItem = {
  id: 'ceramic',
  name: 'HAUT Ceramic',
  tagline: 'UV Fade & Resale Value Defense',
  ...range(CERAMIC.body),
  description:
    'HAUT Ceramic is a dual-layer 9H sealant that bonds directly to your clear coat or PPF, blocking the UV exposure that fades paint and the road grime that dulls resale value. One application, years of hydrophobic gloss — no more wax appointments.',
  inclusions: [
    'Dual-Layer 9H Ceramic Shell',
    'Hydrophobic Nano Coating',
    'UV Inhibitor — Fights Fade',
    'Full-Vehicle Application',
    'Showroom Gloss Enhancement',
  ],
  image: '/assets/placeholders/ceramic-coating.svg',
  imageAlt: 'Ceramic coating application — hydrophobic nano sealant',
  featured: false,
}

export const WINDOW_TINT_PACKAGES: PackageItem[] = [
  {
    id: 'tint-front',
    name: 'Front Windows',
    tagline: 'Daily Heat & UV Defense',
    ...range(TINT.twoFront),
    description:
      'Ceramic IR film on the front driver and passenger windows — the two panels that take the most direct UV exposure and cabin heat on every drive. HAUT Precision Scan-cut for a factory-clean edge with zero bubbling.',
    inclusions: [
      'Front Driver Window',
      'Front Passenger Window',
      'Ceramic IR Film — Blocks Heat & UV',
      'HAUT Precision Scan Cut Pattern',
    ],
    image: '/assets/placeholders/tint-front-window.svg',
    imageAlt: 'Front window ceramic tint coverage',
    featured: false,
  },
  {
    id: 'tint-windshield',
    name: 'Windshield Tint',
    tagline: 'Full Windshield Heat Defense',
    ...range(TINT.windshieldOnly),
    description:
      "Full-coverage ceramic IR film across your entire windshield — a light, legal shade that cuts heat and glare without darkening your view, the front glass most tint packages leave exposed. HAUT Precision Scan-cut to your windshield's curve for a factory-clean edge with zero bubbling.",
    inclusions: [
      'Full Windshield Coverage',
      'Ceramic IR Film — Blocks Heat & UV',
      'HAUT Precision Scan Cut Pattern',
      'No-Bubble Adhesive',
    ],
    image: '/assets/placeholders/tint-windshield.svg',
    imageAlt: 'Full windshield ceramic IR tint',
    featured: false,
  },
  {
    id: 'tint-full',
    name: 'Full Vehicle Tint',
    tagline: 'Full Cabin Heat & UV Defense',
    ...range(TINT.fullCabin),
    description:
      "Ceramic IR film across every side and rear window, cut to each window's exact profile. Blocks the infrared heat and UV radiation that fade interior trim and crack dashboards — without the signal interference of metallic film.",
    inclusions: [
      'All Side Windows',
      'Rear Window',
      'Ceramic IR Film — Blocks Heat & UV',
      'HAUT Precision Scan Cut Pattern',
      'No-Bubble Adhesive',
    ],
    image: '/assets/placeholders/tint-full-vehicle.svg',
    imageAlt: 'Full vehicle ceramic window tint coverage',
    featured: true,
  },
]

// Completed vehicles gallery. Add real install photos to public/assets/work/
// and push an entry per car — the gallery section hides itself while this is empty.
export const WORK_GALLERY: WorkGalleryItem[] = [
  {
    id: 'ferrari-f8-blue',
    image: '/assets/work/Ferrari-F8-full-ppf.webp',
    imageAlt: 'Blue Ferrari F8 Tributo — full body paint protection film at HAUT Flagship Studio',
    vehicle: 'Ferrari F8 Tributo',
    service: 'PPF',
  },
  {
    id: 'ferrari-sf90-black',
    image: '/assets/work/Ferrari-SF90-full-ppf-black.webp',
    imageAlt: 'Black Ferrari SF90 Stradale — full body paint protection film at HAUT Flagship Studio',
    vehicle: 'Ferrari SF90 Stradale',
    service: 'PPF',
  },
  {
    id: 'ferrari-sf90-silver',
    image: '/assets/work/Ferrari-SF90-full-ppf.webp',
    imageAlt: 'Silver Ferrari SF90 Stradale — full body paint protection film at HAUT Flagship Studio',
    vehicle: 'Ferrari SF90 Stradale',
    service: 'PPF',
  },
  {
    id: 'lamborghini-huracan-tecnica',
    image: '/assets/work/Lamborghini-Huracan-Technika.webp',
    imageAlt: 'Blue Lamborghini Huracán Tecnica — paint protection film and ceramic coating at HAUT Flagship Studio',
    vehicle: 'Lamborghini Huracán Tecnica',
    service: 'PPF + Ceramic',
  },
  {
    id: 'lamborghini-revuelto',
    image: '/assets/work/Lamborghini-Rivuelto-full-ppf.webp',
    imageAlt: 'Lime green Lamborghini Revuelto — full body paint protection film at HAUT Flagship Studio',
    vehicle: 'Lamborghini Revuelto',
    service: 'PPF',
  },
  {
    id: 'porsche-gt3rs',
    image: '/assets/work/Porsche-GT3RS-full-ppf.webp',
    imageAlt: 'Green Porsche 911 GT3 RS — full body paint protection film at HAUT Flagship Studio',
    vehicle: 'Porsche 911 GT3 RS',
    service: 'PPF',
  },
  {
    id: 'brabus-g-class',
    image: '/assets/work/brabus-g-class-in-bay.webp',
    imageAlt: 'Satin grey Brabus G-Class in the bay at HAUT Flagship Studio, next to the Graphtec plotter that cuts its film',
    vehicle: 'Brabus G-Class',
    service: 'PPF',
  },
]

export const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: 'alex-perrera-lamborghini',
    video: '/assets/alex-perrera-lamborghini-huracan-review.mp4',
    poster: '/assets/alex-perrera-lamborghini-poster.webp',
    posterAlt: 'Alex Perrera video review of his Lamborghini Huracán Tecnica PPF install',
    name: 'Alex Perrera',
    vehicle: 'Lamborghini Huracán Tecnica',
    service: 'PPF',
    hook: 'His first car with HAUT — on why we cost more than other shops, and why it was worth it.',
    orientation: 'portrait',
  },
  {
    id: 'alex-perrera-range-rover',
    video: '/assets/alex-perrera-range-rover-review.mp4',
    poster: '/assets/alex-perrera-rangerover-poster.webp',
    posterAlt: 'Alex Perrera video review of his Range Rover PPF install at HAUT Flagship Studio',
    name: 'Alex Perrera',
    vehicle: 'Range Rover',
    service: 'PPF',
    hook: 'His second car with HAUT — a repeat client on why he came back and recommends us.',
    orientation: 'landscape',
  },
]

export const SERVICES_OVERVIEW = [
  {
    id: 'ppf',
    name: 'Paint Protection Film',
    tagline: 'High-performance physical shield designed to absorb everyday road impact, helping defend your factory paint against rock chips, swirl marks, and road wear.',
    priceFrom: PPF_FROM_PRICE,
    href: '/ppf',
    image: '/assets/service-ppf.webp',
    imageAlt: 'Paint protection film service overview',
  },
  {
    id: 'ceramic',
    name: 'Ceramic Coating',
    tagline: 'Ultra-gloss hydrophobic barrier that repels dirt and water, making routine washes effortless while helping preserve your paint’s depth and UV resistance.',
    priceFrom: CERAMIC_FROM_PRICE,
    href: '/ceramic',
    image: '/assets/service-ceramic-coating.webp',
    imageAlt: 'Ceramic coating service overview',
  },
  {
    id: 'window-tint',
    name: 'Window Tinting',
    tagline: 'Advanced ceramic tint engineered to reduce cabin heat and block harmful UV rays—enhancing everyday driving comfort while protecting your interior leather and trim.',
    priceFrom: TINT_FROM_PRICE,
    href: '/window-tint',
    image: '/assets/service-window-tinting.webp',
    imageAlt: 'Window tinting service overview',
  },
]

export const TINT_FEATURE_MATRIX: FeatureRow[] = [
  { label: 'Front Driver & Passenger Windows', included: [true, false, true] },
  { label: 'All Rear Side Windows', included: [false, false, true] },
  { label: 'Rear Windshield', included: [false, false, true] },
  { label: 'Ceramic IR Film', included: [true, true, true] },
  { label: 'No-Bubble Adhesive', included: [false, true, true] },
  { label: 'Full Windshield Coverage', included: [false, true, false] },
]

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How long does Paint Protection Film last?',
    answer:
      'High-quality PPF with a self-healing topcoat typically lasts 8–12 years when properly maintained. HAUT installs precision-cut film that covers every exposed panel edge.',
  },
  {
    question: 'Does PPF eliminate the need for waxing?',
    answer:
      'Yes. The hydrophobic topcoat on modern PPF repels water, dirt, and road grime — making traditional wax completely unnecessary. A simple rinse restores gloss.',
  },
  {
    question: 'What is the difference between PPF and ceramic coating?',
    answer:
      'PPF is a physical urethane film that absorbs rock chips and road debris while self-healing minor scratches. Ceramic coating is a nano-chemical sealant applied on top of clear coat or PPF that adds hydrophobic gloss and UV protection. Both can be combined for maximum coverage.',
  },
  {
    question: 'What does the 10-year warranty actually cover?',
    answer:
      'The manufacturer warranty covers yellowing, cracking, and adhesive failure of the self-healing film for 10 years, and is honored nationwide — not just at the installing studio. It does not cover damage from improper washing (automatic brush washes) or physical cuts from an accident.',
  },
  {
    question: 'How far in advance do I need to book?',
    answer:
      'Most services, including Front End and Highway PPF, can be booked same-week. Full Vehicle PPF and combined packages that require multiple days in our climate-controlled bay may need 1–2 weeks of lead time depending on the season.',
  },
  {
    question: 'Where is HAUT Flagship Studio located?',
    answer:
      'HAUT Flagship Studio is located at 361 NJ-17, Hackensack, NJ 07601. We serve the greater Bergen County area.',
  },
]

/**
 * Distances and prices quoted inside articles come from the same data the
 * rest of the site renders, so an article can never name a mile or a dollar
 * the service pages have moved on from. A town missing from serviceArea.ts
 * fails the build rather than printing nothing.
 */
function milesTo(name: string): string {
  const town = ALL_NAMED_TOWNS.find((t) => t.name === name)
  if (!town) throw new Error(`${name} is not in lib/serviceArea.ts`)
  return town.miles.toFixed(1)
}
function ppfPrice(id: PackageItem['id']): string {
  const pkg = PPF_PACKAGES.find((p) => p.id === id)
  if (!pkg) throw new Error(`No PPF package with id ${id}`)
  return `$${pkg.price.toLocaleString('en-US')}`
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'ppf-northern-valley-alpine-tenafly-englewood-cliffs-fort-lee',
    service: 'ppf',
    category: 'Local Guide',
    title: 'Paint Protection Film for the Palisades Towns: Alpine, Tenafly, Englewood Cliffs, Cresskill, Closter and Fort Lee',
    excerpt: `Every town along the Palisades — Alpine, Closter, Demarest, Cresskill, Tenafly, Englewood Cliffs, Fort Lee, Edgewater — lies inside ten miles of the studio at 361 NJ-17. The distance to each, what their cars take on the road down, and which coverage fits.`,
    seoTitle: 'PPF for Alpine, Tenafly, Englewood Cliffs, Closter & Fort Lee',
    metaDescription: `PPF for Alpine, Tenafly, Englewood Cliffs, Cresskill, Closter and Fort Lee: distance to the Hackensack studio, which coverage fits, and package prices.`,
    readTime: '7 min read',
    date: 'October 2026',
    image: '/assets/work/Porsche-GT3RS-full-ppf.webp',
    imageAlt: 'Porsche 911 GT3 RS with full-body paint protection film at HAUT Flagship Studio, Hackensack NJ',
    content: [
      `The studio is at 361 NJ-17 in Hackensack, and the Palisades towns are closer than most of their residents assume. Measured straight from the studio to each town centre: Fort Lee ${milesTo('Fort Lee')} miles, Edgewater ${milesTo('Edgewater')}, Englewood Cliffs ${milesTo('Englewood Cliffs')}, Tenafly ${milesTo('Tenafly')}, Cresskill ${milesTo('Cresskill')}, Demarest ${milesTo('Demarest')}, Closter ${milesTo('Closter')}, Norwood ${milesTo('Norwood')}, Alpine ${milesTo('Alpine')}. The road is Route 4 west from the bridge to Route 17, or the Palisades Parkway down to the same junction. Manhattan is ${milesTo('Manhattan')} miles through the Lincoln Tunnel, which is why the first review on this site, from the owner of two Maybachs, describes the studio as minutes from the city.`,
      `What comes down from these towns is the reason the gallery on this site looks the way it does: a Porsche 911 GT3 RS, two Ferrari SF90s, a Lamborghini Revuelto, a Range Rover with a factory gloss-black finish that its owner wanted in satin. They share one problem. A car garaged in Alpine or Tenafly still commutes down 9W and Route 4 behind the same gravel trucks and landscaping trailers as everyone else, and a stone that would be a blemish on a grey Camry is a visible chip in black Porsche paint. The front of the car takes nearly all of it — bumper, the leading edge of the hood, the fenders, the mirrors and the headlights.`,
      `That is why the Front End Protection package, from ${ppfPrice('front-end')}, is the answer for most daily-driven cars from this side of the county: full bumper, full hood, full fenders, mirrors and lights, in self-healing film. It is not the cheapest way to cover the hood, which is a partial strip with a visible line across the paint; it is the full panel, so there is no line to see.`,
      `The Highway & Track Package, from ${ppfPrice('highway')}, adds the rocker panels, the A-pillars, the leading edge of the roof and the rear wheel arches. It is the right coverage for a low car — the GT3 RS, a Huracán — and for anything that spends its weekends on the Parkway or at Lime Rock, because the rockers and the rear arches take the tyre spray that the front end never sees.`,
      `Full Body Armor, from ${ppfPrice('full-vehicle')}, covers every painted panel. It is the usual choice for a car that will be kept, for anything in a factory matte or satin finish that cannot be spot-resprayed, and for the owner who has already paid once for a respray that did not match. On a gloss car, a satin-finish film over the factory paint gives the matte look without the matte paint, which is what the Range Rover in the reviews had done.`,
      `The process does not change with the postcode. Every panel pattern is traced by hand on the actual car, digitized with HAUT Precision Scan and plotter-cut, so no blade touches the paint; edges are wrapped rather than trimmed on the face of the panel; the car is decontaminated and corrected before any film goes on; and it stays in a climate-controlled bay for the 24 to 48 hours the film takes to bond. A full car is three to five business days. The film carries a ten-year manufacturer warranty, registered to the vehicle.`,
      `The studio is open Monday to Friday, 10 to 7. Bring the car as it is — the wash and decontamination are part of the job, and a freshly waxed car makes the first step longer, not shorter.`,
    ],
  },
  {
    slug: 'ppf-ridgewood-ho-ho-kus-glen-rock-wyckoff-route-17',
    service: 'ppf',
    category: 'Local Guide',
    title: 'PPF on the Route 17 Side: Ridgewood, Ho-Ho-Kus, Saddle River, Franklin Lakes, Wyckoff and Oradell to the Hackensack Studio',
    excerpt: `Ridgewood, Ho-Ho-Kus, Glen Rock, Wyckoff and Oradell sit inside ten miles of 361 NJ-17, and Saddle River, Upper Saddle River and Franklin Lakes just past the line — all straight down the road the dealerships are on. Why the week a new car is delivered is the week to film it, and what each package covers.`,
    seoTitle: 'PPF for Ridgewood, Saddle River, Franklin Lakes & Wyckoff, NJ',
    metaDescription: `PPF for Ridgewood, Ho-Ho-Kus, Saddle River, Franklin Lakes, Wyckoff and Oradell: distance to the studio, why to film a new car early, and prices.`,
    readTime: '6 min read',
    date: 'October 2026',
    image: '/assets/work/Lamborghini-Rivuelto-full-ppf.webp',
    imageAlt: 'Lamborghini Revuelto with full paint protection film at HAUT Flagship Studio, Hackensack NJ',
    content: [
      `Route 17 is the road these towns already use, and the studio is on it. Straight from 361 NJ-17 to each town centre: Paramus ${milesTo('Paramus')} miles, Oradell ${milesTo('Oradell')}, Glen Rock ${milesTo('Glen Rock')}, Ridgewood ${milesTo('Ridgewood')}, Ho-Ho-Kus ${milesTo('Ho-Ho-Kus')}, Wyckoff ${milesTo('Wyckoff')}. Just past the ten-mile line and up the same roads: Saddle River ${milesTo('Saddle River')}, Franklin Lakes ${milesTo('Franklin Lakes')} by way of Route 208, Upper Saddle River ${milesTo('Upper Saddle River')}. The distances are measured, not rounded — every town within ten miles is on the service area page with its own figure, and those three are listed there by name.`,
      `Route 17 through Paramus and north is also where most of Bergen County buys its cars, and that sets the timing. A new car leaves the dealership with paint that has never been chipped, and the first commute up 17 behind a landscaping trailer is where that ends. Film applied in the first week goes over paint that needs no correction, so the first step of the job — decontamination and paint correction — is short, and the film is protecting original paint rather than sealing in the first season's damage. The same job on a two-year-old car starts with fixing what two years on Route 17 did.`,
      `For a daily driver from Ridgewood, Saddle River or Franklin Lakes, the Front End Protection package, from ${ppfPrice('front-end')}, covers the panels that take the hits: full bumper, full hood, full fenders, mirrors, headlights. The Highway & Track Package at ${ppfPrice('highway')} adds the rockers, A-pillars, roof edge and rear arches, which matter on a lowered or wide car and on anything that sees the Parkway at speed. Full Body Armor at ${ppfPrice('full-vehicle')} covers every painted panel and is the choice for a car being kept past the lease, or for a matte or satin factory finish that cannot be spot-repaired.`,
      `Every pattern is traced by hand on the actual car, digitized with HAUT Precision Scan and plotter-cut before your car is touched, so no blade is used on the paint and the edges are wrapped rather than cut on the panel face. The work happens in a climate-controlled bay, the film cures for 24 to 48 hours before the car leaves, and a full vehicle takes three to five business days. The warranty is ten years from the film's manufacturer, registered to the car.`,
      `Window tint and ceramic coating are done in the same bays, and a new car often has all three done in one visit, which is what the reviews from BMW owners on this site describe. Tint is to New Jersey's limits for a passenger car — the window tint page sets out the film options, and the guide to the state's tint law on this blog explains what is legal on which window.`,
      `Hours are Monday to Friday, 10 to 7, at 361 NJ-17, Hackensack — the Lodi end of the road, a mile south of the Route 4 junction.`,
    ],
  },
  {
    slug: 'winter-road-salt-paint-protection-nj',
    service: 'ppf',
    category: 'Maintenance',
    title: 'Winter Driving in New Jersey: Protecting Your Paint From Road Salt',
    seoTitle: 'Protecting Your Paint From New Jersey Road Salt',
    excerpt:
      'Road salt on the Garden State Parkway and Route 17 does real, measurable damage to exposed clear coat over a single winter. Here is what actually protects against it — and what does not.',
    metaDescription:
      'Road salt speeds up paint corrosion over a New Jersey winter. How PPF and ceramic coating actually reduce the damage, and which washing habits matter.',
    readTime: '4 min read',
    date: 'August 2026',
    image: '/assets/placeholders/blog-winter-road-salt.svg',
    imageAlt: 'Winter road salt paint protection guide for New Jersey drivers',
    content: [
      'New Jersey winters mean brine trucks on the Garden State Parkway and Route 17 before every storm, and that salt does not wash off on its own once the roads are clear. It sits in wheel wells, rocker panels, and anywhere a rock chip has already exposed bare metal — and it is chemically corrosive the entire time it is there.',
      'The damage rarely starts on a flawless painted surface. It starts at existing chips and scratches, where salt brine reaches bare metal or primer instead of sealed clear coat. That is why the panels that take the most highway debris — front bumper, hood, rocker panels — are also the panels most exposed to accelerated corrosion once winter driving starts.',
      'Paint protection film\'s job here is the same as it is against gravel: it is a sacrificial physical layer. A rock chip that would have exposed bare metal instead lands on the film, which means the salt has nothing to reach underneath it. This is part of why the Highway & Track package specifically extends coverage to rocker panels and wheel arches — the areas that see the most direct salt spray at speed.',
      'Ceramic coating does not stop physical damage, but it changes how salt behaves on the surface. A hydrophobic surface sheds brine and slush before it dries and cakes on, instead of letting it sit and evaporate in place — which is usually when residue and water spotting get left behind.',
      'The single highest-impact habit during a Jersey winter is rinsing the undercarriage and rocker panels regularly, not just the visible body — salt collects where it is hardest to see. A touchless wash or hand wash with pH-neutral soap is preferable to an automatic brush wash, which is true year-round but matters even more when the car is picking up road grit and salt at the same time.',
      'Front End or Highway PPF paired with ceramic coating is the combination most Bergen County clients run into winter for exactly this reason — physical protection where debris and salt spray actually hit, plus a surface that does not let contamination sit and dwell.',
    ],
  },
  {
    slug: 'new-jersey-window-tint-laws-guide',
    service: 'window-tint',
    category: 'Local Guide',
    title: 'New Jersey Window Tint Laws: What\'s Actually Legal',
    excerpt:
      'Tint darkness rules vary by state, and New Jersey is stricter than most on front glass. Here is what VLT percentage is actually legal on each window before you book an install.',
    metaDescription:
      'New Jersey\'s window tint laws: what VLT percentage is legal on front windows, rear windows and the windshield, and what gets flagged at inspection.',
    readTime: '4 min read',
    date: 'June 2026',
    image: '/assets/placeholders/blog-nj-tint-law.svg',
    imageAlt: 'New Jersey window tint law and VLT guide',
    content: [
      'Window tint darkness is measured in VLT — visible light transmission — the percentage of light that passes through the glass. A higher VLT number means a lighter, more transparent tint; a lower number means darker. New Jersey\'s rules are more conservative than many drivers expect, and they differ by window position.',
      'Front side windows and the windshield both have to let in more than 70% of light under New Jersey law. In practice, that limits front glass to the lightest ceramic IR films — the kind built to cut heat and UV without darkening the view, not the deeper shades most people picture when they think of "window tint."',
      'Rear side windows and the rear windshield are not subject to that same restriction — New Jersey allows any darkness back there, down to the deepest 5% VLT films. That is why a lot of NJ vehicles run a noticeably darker rear cabin than front.',
      'Reflective or mirrored tint is prohibited statewide, regardless of which window it is on. This is a common point of confusion for drivers coming from states with different rules, or comparing notes with out-of-state shops.',
      'Illegal tint is something New Jersey\'s vehicle inspection can flag, and it is also something an officer can cite during a traffic stop independent of inspection. The safest approach is to confirm the legal VLT for each window position before the film goes on, not after — a shop working from New Jersey\'s actual limits will spec the front windows and windshield differently from the rear glass by default.',
      'This is also why a full-vehicle tint quote is never really "pick one darkness for everything." At HAUT, every job accounts for New Jersey\'s per-window limits from the start, so the front glass stays street-legal while the rear cabin can go as dark as the client wants.',
    ],
  },
  {
    slug: 'ceramic-coating-lifespan-maintenance-guide',
    service: 'ceramic',
    category: 'Maintenance',
    title: 'How Long Does Ceramic Coating Actually Last? A Realistic Maintenance Guide',
    seoTitle: 'How Long Does Ceramic Coating Last? A Maintenance Guide',
    excerpt:
      'Ceramic coating doesn\'t fail overnight — its hydrophobic performance fades gradually with UV exposure, contamination, and wash habits. Here is what actually determines whether a coating holds up for two years or five.',
    metaDescription:
      'Ceramic coating lifespan depends on UV exposure, wash habits and maintenance, not a fixed expiry date. What decides how long the hydrophobic layer holds.',
    readTime: '5 min read',
    date: 'April 2026',
    image: '/assets/placeholders/blog-ceramic-lifespan.svg',
    imageAlt: 'Ceramic coating lifespan and maintenance guide',
    content: [
      'Ceramic coating is often sold with a single headline number — two years, five years, "lifetime" — as if the hydrophobic shell simply switches off on a set date. It does not work that way. The 9H-hard layer itself is durable, but the surface-level hydrophobic performance that makes water bead and slide off degrades gradually, and how fast depends almost entirely on what happens to the car after installation.',
      'What actually degrades first is the outermost molecular layer that creates the water-repelling effect — not the hardness or the UV protection underneath it. A coating can still be doing its job of blocking oxidation and resisting light scratches long after the water no longer beads as dramatically as it did in month one.',
      'UV exposure is the single biggest factor. A vehicle that spends most of its time outdoors in direct sun will see the hydrophobic layer break down faster than a garaged car, the same way a roof coating or window film degrades faster under constant sunlight. Contamination matters just as much — bird droppings, tree sap, and industrial fallout are acidic or abrasive, and the longer they sit on a coated surface, the more they etch into the layer meant to protect it.',
      'Wash habits do more damage to a ceramic coating\'s lifespan than almost anything else. Automatic brush washes use the same stiff bristles that dull PPF edges, and on a ceramic-coated surface they strip the hydrophobic layer in a fraction of the time a hand wash or touchless wash would take. A pH-neutral soap and a two-bucket hand wash — or a quality touchless wash — is what actually protects the investment.',
      'Most professional dual-layer ceramic systems, including HAUT Ceramic, are formulated for multi-year performance rather than a single-season shine. Real-world results still depend heavily on parking conditions and wash routine — a garaged daily driver washed by hand will hold hydrophobic performance meaningfully longer than a car parked outdoors and run through an automatic wash weekly.',
      'A coating losing some water-beading intensity after a year or two is not a failure — it is the expected curve, and a maintenance detail or topper application can refresh the surface without a full correction and reapplication. Combined with paint protection film on the panels that take physical impact, ceramic coating is one half of a system, not a standalone forever-shield — the two protect against different things and neither replaces the other.',
    ],
  },
  {
    slug: 'ppf-vs-ceramic-coating-hackensack',
    service: 'ppf',
    category: 'Technical Guide',
    title: 'PPF vs. Ceramic Coating: When to Use Which (And When to Use Both)',
    seoTitle: 'PPF vs. Ceramic Coating: Which to Use, and When to Use Both',
    excerpt:
      'Paint Protection Film and ceramic coating solve different problems. PPF is a physical barrier — ceramic is a chemical sealant. Understanding the distinction helps you decide what your vehicle actually needs.',
    metaDescription:
      'PPF and ceramic coating solve different problems: film is a physical barrier, ceramic a chemical sealant. How to decide which one your car needs.',
    readTime: '5 min read',
    date: 'February 2026',
    image: '/assets/placeholders/blog-ppf-vs-ceramic.svg',
    imageAlt: 'PPF vs ceramic coating comparison diagram',
    content: [
      'Paint Protection Film (PPF) and ceramic coating are routinely marketed as competing products. They are not. They operate at different physical layers and solve different problems.',
      'PPF is a urethane film — a physical substrate bonded to your painted surface. It absorbs kinetic energy from rock chips, road debris, bug acid, and minor abrasion. The self-healing topcoat in modern PPF reforms at temperatures reachable by direct sunlight, erasing light swirl marks without any manual intervention.',
      'Ceramic coating is a nano-chemical sealant applied as a liquid that cures into a glass-like layer directly on your clear coat (or on top of PPF). It does not absorb impact. What it does: creates a hydrophobic surface, adds gloss depth, and blocks UV from degrading the material beneath.',
      'The key question: what are you protecting against? If your vehicle sees highway driving, rock chips are your primary threat. PPF is the correct answer. Ceramic coating applied without PPF does not stop a rock chip.',
      'If you drive mainly city routes, park indoors, and care primarily about water behavior and ease of cleaning — ceramic coating alone may be sufficient. The hydrophobic layer is real and significant: water contact angles above 110° mean most grime rinses off with plain water.',
      'The most comprehensive approach: PPF on high-impact zones (front end, rocker panels), then ceramic coating applied on top of the PPF and across the full vehicle. You get physical impact protection where it matters and hydrophobic performance everywhere.',
      'At HAUT, both services are available individually or as a combined package. The Highway PPF + Ceramic combination is the most requested for daily drivers that see significant NJ Turnpike and Garden State Parkway mileage.',
    ],
  },
  {
    slug: 'how-long-does-ppf-last',
    service: 'ppf',
    category: 'Maintenance',
    title: 'How Long Does Paint Protection Film Last? Realistic Timelines by Usage',
    seoTitle: 'How Long Does Paint Protection Film Last? Real Timelines',
    excerpt:
      'Most PPF manufacturers quote 10 years. The real answer depends on UV exposure, washing frequency, and whether the topcoat is self-healing. Here is what to expect based on driving patterns.',
    metaDescription:
      'Most PPF manufacturers quote 10 years. The real answer depends on UV exposure, washing frequency, and whether the topcoat is self-healing.',
    readTime: '4 min read',
    date: 'December 2025',
    image: '/assets/placeholders/blog-ppf-lifespan.svg',
    imageAlt: 'PPF lifespan guide — how long does film last',
    content: [
      'Every PPF manufacturer quotes a 10-year warranty. That number is accurate — under controlled conditions. Real-world lifespan varies significantly based on UV exposure, washing habits, and installation quality.',
      'UV exposure is the primary degradation factor. PPF installed on vehicles parked outdoors in direct sun will yellow and lose elasticity faster than film on a garaged vehicle. Modern film includes integrated UV inhibitors rated for ASTM G154 accelerated weathering tests, but prolonged continuous exposure still shortens effective life.',
      'Washing frequency matters. Automatic car washes with rotating brushes are the fastest way to destroy PPF. The mechanical friction abrades the self-healing topcoat, eventually removing it entirely. Touchless washes or hand washes with proper pH-neutral soap extend film life significantly.',
      'The self-healing topcoat is a consumable layer. Over years of use, its ability to reflow diminishes. By year 7–8, the topcoat may no longer fully erase light scratches at ambient temperatures — though the UV and chip protection beneath remains functional.',
      'For daily highway drivers in New Jersey, a realistic expectation on front-end PPF is 6–8 years of peak performance, with physical protection continuing beyond that. Full vehicle PPF on garaged cars regularly reaches the 10-year mark without visible degradation.',
      'Installation quality affects longevity. Film applied with visible bubbles, lifting edges, or improper heat-forming will fail earlier — not because of the film itself, but because moisture and contamination can enter through compromised seals.',
    ],
  },
  {
    slug: 'ppf-installation-hackensack-nj-guide',
    service: 'ppf',
    category: 'Local Guide',
    title: 'Getting PPF in Hackensack, NJ: What the Process Actually Looks Like',
    seoTitle: 'Getting PPF in Hackensack, NJ: What the Process Looks Like',
    excerpt:
      'From first consultation to final delivery, a full vehicle PPF installation takes 3–5 days at HAUT. Here is a step-by-step walkthrough of the process, including paint decontamination, digital pattern cutting, and post-install care.',
    metaDescription:
      'From first consultation to final delivery, a full vehicle PPF installation takes 3–5 days at HAUT. Here is a step-by-step walkthrough.',
    readTime: '6 min read',
    date: 'October 2025',
    image: '/assets/placeholders/blog-hackensack-ppf.svg',
    imageAlt: 'PPF installation process at HAUT Flagship Studio Hackensack',
    content: [
      'Most clients arrive expecting a same-day job. PPF installation — done correctly — takes time. A full vehicle wrap at HAUT requires 3–5 business days depending on vehicle complexity and film selection.',
      'Day 1: Paint Inspection and Decontamination. Before any film is cut or applied, the vehicle goes through a full decontamination wash, clay bar treatment, and paint correction if needed. Applying PPF over contamination or swirl marks locks those defects under the film permanently.',
      'Day 1–2: Digital Pattern Generation. Every panel template is traced by hand on the actual car, then digitized through HAUT Precision Scan and plotted. This eliminates on-car trimming — a practice that risks cutting through the clear coat. Patterns account for every recessed edge, antenna mount, and body line.',
      'Day 2–4: Film Application. Panels are applied in sections, starting with the most complex geometry (front bumper, hood leading edge). Each section is wet-applied using a slip solution, positioned precisely, then heat-formed around edges and into recesses. Heat guns and squeegees remove all moisture and air.',
      'Day 4–5: Cure and Quality Check. The film requires 24–48 hours to fully bond. During this window, the vehicle stays in a climate-controlled bay. After cure, every panel is inspected under LED lighting for lifting edges, contamination, or optical distortion.',
      'Day 5: Client Delivery and Care Briefing. Every client receives a written care guide: no car washes for 7 days, avoid high-pressure direct spraying on edges for 30 days, use pH-neutral wash soap. We walk through every panel and explain what to expect as the film settles.',
      'HAUT is located at 361 NJ-17 in Hackensack — accessible from Bergen County, Hudson County, and NYC metro.',
    ],
  },
]

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 1,
    name: 'Andrei K.',
    vehicle: 'Mercedes-Maybach (x2)',
    rating: 5,
    text: 'Had both of my Maybachs fully polished and ceramic coated here — the results are absolutely stunning. Best work in the area, just minutes from Manhattan. Professional, detailed, and truly top-notch service!',
    date: 'September 2025',
    datePublished: '2025-09',
  },
  {
    id: 2,
    name: 'Alex A.',
    vehicle: 'Range Rover',
    rating: 5,
    text: 'Vadim and his team did a phenomenal job with my new Range Rover when I was looking for a very high quality PPF. Protecting the car and the original gloss black paint and gave it a truly incredible authentic deep Matte/Satin finish look. I was also very impressed with his advanced computerized system which precuts the high end PPF material using a special machine into every single precisely fitting piece — no manual cutting whatsoever, and the final fit was to perfection. No bubbles or uneven spots or anything, really clean job.',
    date: 'February 2026',
    datePublished: '2026-02',
  },
  {
    id: 3,
    name: 'Myth P.',
    vehicle: 'BMW M5 & X5M',
    rating: 5,
    text: "I have had the pleasure of using this team for two of my BMWs (M5C and now an X5M). From end to end, I've been impressed with their attention to detail, their responsiveness to my requests, and the overall quality of their work and the materials used. My M5 was fully PPF'd (exterior and interior) and my X5M is PPF'd on the full front end. If for any reason I had issues or small imperfections, the team never hesitated to take me in right away and get it fixed.",
    date: 'March 2025',
    datePublished: '2025-03',
  },
  {
    id: 4,
    name: 'Saumil P.',
    vehicle: 'BMW — Full PPF, Tint & Ceramic',
    rating: 5,
    text: "This was an absolutely incredible experience. The team here is excellent. Great line of communication, and the work is absolutely flawless. Brought my new car to the shop, and had a full PPF, tints and ceramic coating of the wheels performed. You can tell the level of detail with the work. I'm very happy with how things turned out and I will definitely be referring my friends and family here.",
    date: 'June 2026',
    datePublished: '2026-06',
  },
  {
    id: 5,
    name: 'Ignatius A.',
    vehicle: 'BMW X4',
    rating: 5,
    text: "I couldn't be happier with the service I received! From start to finish, the team was professional, friendly, and incredibly knowledgeable. I came in to get my car wrapped, and they exceeded my expectations. The quality of their work is outstanding, and the attention to detail is second to none. My car looks absolutely stunning!",
    date: 'October 2024',
    datePublished: '2024-10',
  },
  {
    id: 6,
    name: 'Grigory',
    vehicle: 'Mercedes-AMG CLE53',
    rating: 5,
    text: 'He did a great job with the blue matte wrap on my new 2026 Mercedes AMG CLE53! I highly recommend this shop!',
    date: 'August 2026',
    datePublished: '2026-08',
  },
  {
    id: 7,
    name: 'Gregory D.',
    vehicle: 'Tesla Cybertruck',
    rating: 5,
    text: "I recently had my Cybertruck wrapped and I couldn't be happier with the results! The price was competitive, the quality of the vinyl wrap is top-notch, and the installation was flawless and done on schedule as promised. The color and finish are exactly what I wanted, and the wrap has held up beautifully over the past few months.",
    date: 'July 2024',
    datePublished: '2024-07',
  },
  {
    id: 8,
    name: 'Philip C.',
    vehicle: 'Tesla Model Y',
    rating: 5,
    text: "Vadim and his crew are top notch. They did an excellent and careful job with the Model Y. Communication from the start was seamless and easy. He didn't try to sell you on anything extra and tells you the truth on what could look the best and give you options. Definitely would recommend.",
    date: 'January 2024',
    datePublished: '2024-01',
  },
  {
    id: 9,
    name: 'Gianna D.',
    vehicle: 'Repeat PPF Client',
    rating: 5,
    text: "This is our third time using Vadim for PPF, and we've had a great experience every single time. Vadim is professional, reliable, and his attention to detail is amazing. We've never had any issues, and the quality of the work is always top notch. It's hard to trust just anyone with your cars, but we know they're in great hands.",
    date: 'August 2026',
    datePublished: '2026-08',
  },
  {
    id: 10,
    name: 'Ilesh Patel',
    vehicle: 'Full Vehicle Wrap',
    rating: 5,
    text: 'If you need your car wrapped by real experts than Steve and Vadim are your people to go to. They wrapped less than 5 days and the wrap is perfect. 1000% recommend.',
    date: 'September 2025',
    datePublished: '2025-09',
  },
  {
    id: 11,
    name: 'Anna Shlepina',
    vehicle: 'Mercedes-AMG G63',
    rating: 5,
    text: 'Guys did incredible job on my G63. Its matte finish from factory and I didn\'t know that without ppf there will be some debris on the paint, couldn\'t find professionals in Staten Island, but finaly found this guys. Thanks a lot. Next step is windows tint after ill get inspection',
    date: 'September 2024',
    datePublished: '2024-09',
  },
  {
    id: 12,
    name: 'Slun Tay',
    vehicle: 'BMW X5 M60',
    rating: 5,
    text: 'Absolutely thrilled with the exceptional job Car Wrap Experts did on my X5M60! Opted for a matte finish PPF, and the results are stunning. The journey from Brooklyn to Hackensack, NJ, was entirely worth it for the quality these guys deliver. Though a bit pricey, every penny was worth the investment. Top-notch work, and I highly recommend their services!',
    date: 'September 2024',
    datePublished: '2024-09',
  },
  {
    id: 13,
    name: 'Michy Garvs',
    vehicle: 'Red Matte Finish',
    rating: 5,
    text: 'I wanted a red matte, but HAUT exceeded my expectations, it looked better. They did a great job & took really good care of my precious car. The owner & staff are all amazing, respectful, & are really good at what they do.',
    date: 'August 2026',
    datePublished: '2026-08',
  },
  {
    id: 14,
    name: 'Irina Sokolenko',
    vehicle: 'Color Change',
    rating: 5,
    text: '2,5 years ago I made the right choice, I chose Vadim and his team to paint my car. This is the best job , it\'s not only my opinion but also my friends opinion). Coming soon for a color upgrade. My choice is Vadim! He\'s the best!',
    date: 'September 2025',
    datePublished: '2025-09',
  },
  {
    id: 15,
    name: 'Kevin Colombo',
    vehicle: 'Debadge & Paint Correction',
    rating: 5,
    text: 'Amazing work by Vadim, another shop messed up my debadge but Vadim saved me from a paint job !!',
    date: 'September 2025',
    datePublished: '2025-09',
  },
  {
    id: 16,
    name: 'Aye Jones',
    vehicle: 'Full Vehicle Wrap',
    rating: 5,
    text: 'One Thing I can say this guy is the best guy and great for what he do he really treat your car wit care and he make sure it\'s wrap with perfections and it\'s a reasonable price if you a guy that honor your car like me you will definitely go to him he\'s a guy that give you great A Service thank you for treating my car making it look as good it first came out the dealership !!',
    date: 'October 2025',
    datePublished: '2025-10',
  },
  {
    id: 17,
    name: 'Hugh',
    vehicle: 'Full PPF',
    rating: 5,
    text: 'I recently had my new car fully protected with Paint Protection Film (PPF) by Vadim and his installers at Car Wrap Experts, and I couldn’t be more impressed. The quality of their work is outstanding—my car looks flawless. Even more impressive is their 10 year warranty! Vadim’s professionalism stood out; he was always responsive and provided a very fair price for the service. To top it off, they delivered my car back to me using their enclosed trailer, ensuring it remained pristine. I highly recommend Car Wrap Experts to anyone seeking top-notch vehicle protection and exceptional customer service.',
    date: 'September 2025',
    datePublished: '2025-09',
  },
]

export const PPF_FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Will razor blades touch my paint during installation?',
    answer:
      "No. Every panel pattern is 100% digitally cut with HAUT Precision Scan technology before it ever reaches your vehicle. Installers hand-tuck and heat-form each edge on the car — a blade never makes contact with your clear coat.",
  },
  {
    question: 'Will the film pull paint off when it is removed?',
    answer:
      "Not from factory paint — it comes off clean. Paint lifting at removal comes from repainted panels and from edge prep — an adhesion promoter some shops brush on film edges to make them grab harder, which bonds the film into the clear coat. We don't use edge prep. If a panel has been repainted, tell us at the consultation and we'll go through it before any film goes on.",
  },
  {
    question: 'Do you take the bumpers or headlights off to install PPF?',
    answer:
      "No. Bumpers, headlights, and trim stay on the car — film is wrapped into the panel gaps by hand, with a finish that matches a disassembled install, without unclipping sensors or disturbing panel alignment. Door handles and emblems are removed only if you ask for it.",
  },
  {
    question: 'What if an edge starts lifting?',
    answer:
      "A lifted edge is an installation fault, not normal wear, so it's our responsibility and we fix it at no charge. Edges are wrapped behind the panel and heat-sealed, then inspected under raking LED light before the car leaves.",
  },
  {
    question: 'Can I wash my car normally with PPF installed?',
    answer:
      'Yes — hand washing and touchless car washes are completely safe once the film has cured. We recommend avoiding automatic brush washes permanently, since stiff bristles can trap grit against film edges and cause premature lifting.',
  },
  {
    question: 'What happens if a rock damages the film?',
    answer:
      'Minor impacts are absorbed by the film and often self-heal with sunlight or heat. If a deeper chip or gouge does get through, only that panel section needs to be replaced — your factory paint underneath stays untouched and fully protected.',
  },
  {
    question: 'Is the 10-year warranty transferable if I sell the car?',
    answer:
      'Yes. The manufacturer warranty is fully transferable to the next owner at no cost — a meaningful resale talking point for buyers who care about factory paint condition.',
  },
]

export const CERAMIC_FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How long does HAUT Ceramic last?',
    answer:
      "HAUT Ceramic is a single application that holds its hydrophobic gloss for years, not months — unlike a spray sealant or wax that washes out after a handful of cleanings. Actual lifespan depends on parking conditions and wash habits, which we'll walk through at your consultation.",
  },
  {
    question: 'Do I need paint correction before coating?',
    answer:
      "Yes, if your paint has swirl marks, light scratches, or oxidation. HAUT Ceramic bonds directly to whatever is on the surface when it cures, so any defects underneath get sealed in permanently along with the gloss. Every application starts with a multi-stage machine correction to remove them first.",
  },
  {
    question: 'Can I use an automatic car wash after ceramic coating?',
    answer:
      'Touchless automatic washes are safe. We recommend avoiding automatic brush washes — the stiff bristles will dull the hydrophobic finish faster than hand washing or a touchless wash with pH-neutral soap.',
  },
  {
    question: 'Can HAUT Ceramic be applied over PPF or a vinyl wrap?',
    answer:
      "Yes. HAUT Ceramic bonds to clear coat, paint protection film, and vinyl wrap alike, adding a sacrificial hydrophobic layer on top — it takes the UV and chemical exposure that would otherwise stain or prematurely yellow the film underneath.",
  },
]

export const TINT_FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What tint darkness (VLT) can I get in New Jersey?',
    answer:
      "New Jersey law requires front side windows and the windshield to let in more than 70% of light, so both can only take the lightest legal shade. Rear side windows and the rear windshield can go as dark as 5% VLT. We'll confirm the legal option for each window at your consultation, so what you drive off with is street-legal from day one.",
  },
  {
    question: 'Will ceramic tint interfere with my phone or GPS signal?',
    answer:
      'No. HAUT uses ceramic IR film with non-metallic particles, so it blocks heat without interfering with radio, GPS, or phone signal — unlike older dyed or metallic films.',
  },
  {
    question: 'How long before I can roll down my windows?',
    answer:
      "Give the adhesive several days to fully cure before rolling a freshly tinted window down — exact timing depends on the film and the weather. We'll walk you through the timeline for your vehicle at pickup.",
  },
  {
    question: 'Can I combine window tint with PPF or ceramic coating?',
    answer:
      "Yes. Window tint is applied to the glass, so it doesn't interact with PPF or ceramic coating on the painted panels — most clients combine all three in one visit.",
  },
]
