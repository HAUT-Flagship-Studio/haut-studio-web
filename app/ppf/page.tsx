import type { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import GlossMatteSlider from '@/components/GlossMatteSlider'
import InstallFears from '@/components/InstallFears'
import InstallationStandard from '@/components/InstallationStandard'
import Packages from '@/components/Packages'
import VideoTestimonials from '@/components/VideoTestimonials'
import PPFFaq from '@/components/PPFFaq'
import PPFFinalCTA from '@/components/PPFFinalCTA'
import DriveFrom from '@/components/DriveFrom'
import { PPF_PACKAGES, PPF_FAQ_ITEMS } from '@/lib/data'
import { MAKE_PAGES } from '@/lib/makes'
import { buildFaqSchema } from '@/lib/faqSchema'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import ServiceAtAGlance from '@/components/ServiceAtAGlance'
import { PPF_FROM_PRICE } from '@/lib/pricing'

const PAINT_THREATS = [
  {
    title: 'Rock Chips & Debris',
    detail: "Absorbs high-speed impacts from gravel and road debris, leaving the film to take the hit so your clear coat doesn't.",
  },
  {
    title: 'Swirls & Wash Scratches',
    detail: 'Self-healing topcoat flows back together with ambient heat, erasing fine scratches and swirl marks.',
  },
  {
    title: 'UV Fading & Stains',
    detail: 'Blocks UV and resists chemical stains from bird droppings, bug splatter, and road salt.',
  },
  {
    title: 'Passes Paint-Depth Inspection',
    detail: 'Film sits on top of the clear coat, so a paint-depth gauge still reads factory-original — no repaint flag at a pre-purchase inspection or trade-in.',
  },
]

// Title and description name the service the way people search for it —
// "paint protection film", "clear bra", the town — and the from-price, read
// from the calculator. Before 2026-12-13 the homepage, not /ppf, answered
// those searches (see components/ServiceAtAGlance.tsx).
export const metadata: Metadata = {
  title: 'Paint Protection Film & Clear Bra in Hackensack, NJ | HAUT',
  description: `Paint protection film (clear bra) in Hackensack, NJ from $${PPF_FROM_PRICE.toLocaleString('en-US')}: plotter-cut so no blade touches paint, 10-year transferable warranty.`,
  alternates: {
    canonical: 'https://hautppfstudio.com/ppf',
  },
}

// The service this page sells, with the package prices the page shows.
// Provider points at the sitewide AutomotiveBusiness in app/layout.tsx.
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Paint Protection Film Installation',
  alternateName: ['PPF', 'Clear Bra'],
  serviceType: 'Paint protection film installation',
  url: 'https://hautppfstudio.com/ppf',
  provider: { '@id': 'https://hautppfstudio.com/#studio' },
  areaServed: { '@type': 'AdministrativeArea', name: 'Bergen County, New Jersey' },
  offers: PPF_PACKAGES.map((pkg) => ({
    '@type': 'Offer',
    name: pkg.name,
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: pkg.price,
      ...(pkg.priceMax ? { maxPrice: pkg.priceMax } : {}),
      priceCurrency: 'USD',
    },
  })),
}

export default function PPFPage() {
  // The questions below are the ones this page renders, so the markup
  // describes what a visitor can actually read.
  const faqSchema = buildFaqSchema(PPF_FAQ_ITEMS)

  return (
    <main>
      <BreadcrumbSchema trail={[{ name: 'Paint Protection Film', path: '/ppf' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Hero
        backgroundImage="/assets/ppf-page-cover.webp"
        locationBadge="✦ Manufacturer Flagship Studio"
        heading={
          <>
            <span className="block font-roboto font-medium text-sm sm:text-base tracking-[0.2em] uppercase text-[#DADADA] mb-4">
              Paint Protection Film in Hackensack,&nbsp;NJ
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">Uncompromising</span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">Protection for Your</span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#9FFE0A]">Factory Paint.</span>
          </>
        }
        subtitle="Defend your vehicle against rock chips, swirl marks, and road debris with HAUT's proprietary self-healing Paint Protection Film. Digitally cut with zero razor blades on your paint, extended for wrapped edges, and backed by a 10-year manufacturer warranty."
        trustBadges={['★ 5.0 Google Reviews', '100% HAUT Precision Scan Cut (Zero Blades)', 'Custom Extended-Wrapped Edges', '10-Year Transferable Warranty']}
      />

      <ServiceAtAGlance
        track="ppf_glance"
        service="PPF"
        heading="Paint Protection Film (Clear Bra) in Hackensack, NJ"
        intro="Paint protection film — also called PPF or clear bra — is a clear, self-healing film laid over the factory clear coat. It takes the stone chips, wash scratches and road salt instead of the paint, and a paint-depth gauge still reads factory-original under it. HAUT Flagship Studio is the film manufacturer's own studio and installs it at 361 NJ-17 in Hackensack."
        packages={PPF_PACKAGES}
        priceNote={
          <>
            The price depends on the vehicle class: Tesla, sedan or coupe, SUV, or exotic and large SUV. The{' '}
            <a href="#packages" className="underline underline-offset-2 hover:text-[#9FFE0A]">table below</a> lists every class.
          </>
        }
        facts={[
          {
            term: 'Time',
            detail:
              'A full car takes three to five business days. After the last panel the film bonds for 24 to 48 hours in a climate-controlled bay before the car leaves.',
          },
          {
            term: 'Warranty',
            detail:
              'Ten years from the film manufacturer against yellowing, cracking and adhesive failure, registered to the car and transferable to the next owner.',
          },
          {
            term: 'Cutting',
            detail:
              'Patterns are traced by hand on the car, digitized with HAUT Precision Scan and plotter-cut before the car enters the bay. No blade is used on the paint; edges are wrapped behind the panel.',
          },
        ]}
      />

      <InstallFears />

      <InstallationStandard />

      {/* Why PPF: what factory paint is worth, and what the film takes instead of it */}
      <section
        id="hazards"
        className="bg-[#1A292E] precision-grid"
        aria-label="Why paint protection film is non-negotiable"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-4xl">
            <p className="text-[#9FFE0A] font-roboto text-sm tracking-[0.2em] uppercase mb-3">
              ✦ Why PPF Is Non-Negotiable
            </p>
            <h2 className="font-kanit font-bold text-white text-4xl lg:text-5xl leading-tight mb-6">
              Factory Paint Can Never
              <br />
              <span className="text-[#9FFE0A]">Be Replicated.</span>
            </h2>
            <p className="font-roboto text-[#DADADA] text-base leading-relaxed mb-4">
              Original OEM paint is applied under factory conditions no bodyshop can match — electrostatic
              application, robotic consistency, and bake-cured clear coat in a contaminant-free environment.
              Once a panel is repainted, that factory finish is gone permanently, and it shows to anyone who
              checks paint depth with a gauge.
            </p>
            <p className="font-roboto text-[#DADADA]/70 text-sm leading-relaxed">
              A single repainted panel can measurably reduce resale value and flags the vehicle in a pre-purchase
              inspection. Paint protection film is an invisible, sacrificial layer between your factory finish
              and the road — it takes the damage so your original paint never has to.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {PAINT_THREATS.map((t) => (
              <div key={t.title} className="bg-[#0D1216] border border-white/10 rounded-2xl p-6">
                <h3 className="font-kanit font-semibold text-white text-lg mb-2 leading-snug">{t.title}</h3>
                <p className="font-roboto text-[#DADADA]/70 text-sm leading-relaxed">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gloss vs. Satin Matte */}
      <section
        className="bg-[#1A292E] precision-grid"
        aria-label="Gloss versus satin matte PPF finishes"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="mb-14">
            <p className="text-[#9FFE0A] font-roboto text-sm tracking-[0.2em] uppercase mb-3">
              Choose Your Finish
            </p>
            <h2 className="font-kanit font-bold text-white text-4xl lg:text-5xl leading-tight mb-4">
              Gloss vs. Satin
              <br />
              <span className="text-[#9FFE0A]">Choose Your Finish</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#9FFE0A]" />
          </div>

          <div className="mb-10 max-w-4xl mx-auto">
            <GlossMatteSlider
              glossSrc="/assets/ppf-finish-gloss.webp"
              matteSrc="/assets/ppf-finish-matte.webp"
              alt="Chevrolet Corvette C8"
            />
            <p className="text-center font-roboto text-[#DADADA]/50 text-xs tracking-widest uppercase mt-3">
              Drag to compare
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card-folded bg-[#1A292E]/90 backdrop-blur border border-slate-800 hover:border-[#9FFE0A]/40 transition-all duration-300 p-8">
              <p className="text-[#9FFE0A] font-roboto text-xs tracking-widest uppercase mb-2">
                Optical Clarity
              </p>
              <h3 className="font-kanit font-bold text-white text-2xl mb-4">
                Ultra-Gloss PPF
              </h3>
              <p className="font-roboto text-[#DADADA]/70 text-sm leading-relaxed">
                Deepens your factory color depth rather than dulling it, repels water and dirt with a
                hydrophobic topcoat, and cures completely invisible — indistinguishable from bare paint
                even under direct light.
              </p>
            </div>
            <div className="card-folded bg-[#1A292E]/90 backdrop-blur border border-slate-800 hover:border-[#9FFE0A]/40 transition-all duration-300 p-8">
              <p className="text-[#9FFE0A] font-roboto text-xs tracking-widest uppercase mb-2">
                Satin Transformation
              </p>
              <h3 className="font-kanit font-bold text-white text-2xl mb-4">
                Satin Matte PPF
              </h3>
              <p className="font-roboto text-[#DADADA]/70 text-sm leading-relaxed">
                Protects a factory matte or satin finish with the same self-healing film, or transforms
                gloss factory paint into a sleek satin-matte look — without paying for a $10,000+ OEM
                matte paint option.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Packages
        packages={PPF_PACKAGES}
        classTable
        eyebrow="Coverage Packages"
        title={
          <>
            Choose Your
            <br />
            <span className="text-[#9FFE0A]">Coverage Level</span>
          </>
        }
      />

      {/* By make: the cars from this bay, with Exotic & Huge SUV pricing */}
      <section
        className="bg-[#1A292E] py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-800"
        aria-label="Paint protection film by make"
        data-track-section="ppf_makes"
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <p className="text-[#9FFE0A] font-roboto text-sm tracking-[0.2em] uppercase shrink-0">✦ By Make</p>
          <div className="flex flex-wrap gap-3">
            {MAKE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/ppf/${page.slug}`}
                className="btn-outline px-5 py-2.5 text-sm rounded-none"
              >
                {page.make} PPF →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      <section
        className="bg-[#1A292E] precision-grid py-20 md:py-28 px-4 sm:px-6 lg:px-8"
        aria-label="Complete your protection"
        data-track-section="ppf_ceramic"
      >
        <div className="max-w-5xl mx-auto">
          <div className="mb-10 text-center">
            <p className="text-[#9FFE0A] font-roboto text-sm tracking-[0.2em] uppercase mb-3">
              ✦ Complete the Protection
            </p>
            <h2 className="font-kanit font-bold text-white text-3xl lg:text-4xl leading-tight">
              PPF Stops Impact.
              <br />
              <span className="text-[#9FFE0A]">Pair It With the Rest.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-folded bg-[#1A292E]/90 backdrop-blur border border-slate-800 p-8 flex flex-col justify-center">
              <h3 className="font-kanit font-bold text-white text-2xl mb-3">
                Add Ceramic Coating
              </h3>
              <p className="font-roboto text-[#DADADA]/70 text-sm leading-relaxed mb-6">
                PPF absorbs the impact — ceramic coating adds the hydrophobic gloss and UV protection
                on top, so washes take minutes and the finish stays deeper for years.
              </p>
              <Link href="/ceramic" className="btn-outline px-6 py-3 text-sm text-center rounded-none self-start">
                View Ceramic Coating →
              </Link>
            </div>
            <div className="card-folded bg-[#1A292E]/90 backdrop-blur border border-slate-800 p-8 flex flex-col justify-center">
              <h3 className="font-kanit font-bold text-white text-2xl mb-3">
                Add Window Tinting
              </h3>
              <p className="font-roboto text-[#DADADA]/70 text-sm leading-relaxed mb-6">
                Cut from the same HAUT Precision Scan patterns as your PPF — ceramic IR film blocks
                cabin heat and UV fade at the glass.
              </p>
              <Link href="/window-tint" className="btn-outline px-6 py-3 text-sm text-center rounded-none self-start">
                View Window Tinting →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VideoTestimonials
        ids={['alex-perrera-lamborghini']}
        eyebrow="✦ Is It Worth The Price?"
        title={
          <>
            A Client On Why We
            <br />
            <span className="text-[#9FFE0A]">Cost More — And Why It's Worth It.</span>
          </>
        }
      />

      <DriveFrom service="paint protection film" />

      <PPFFaq />

      <PPFFinalCTA />
    </main>
  )
}
