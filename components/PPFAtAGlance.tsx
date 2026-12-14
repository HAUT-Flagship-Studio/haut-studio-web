import Link from 'next/link'
import { PPF_PACKAGES, STUDIO } from '@/lib/data'

/**
 * The short answer, right under the /ppf hero: what PPF is, what it costs,
 * how long the car stays, the warranty and where the studio is — in plain
 * sentences a search engine or an AI assistant can quote.
 *
 * Why it exists (2026-12-13, Search Console 90 days): Google answered
 * "ppf near me", "car paint protection film", "clear bra" with the homepage
 * at positions 1–8, and /ppf with positions 30–70. The homepage said
 * "paint protection film" 13 times, /ppf 7, and /ppf never said "clear bra",
 * the word competitors' pages are built on. This block puts the service, its
 * other name, the price and the address in the first screen of the page that
 * is meant to rank for them.
 *
 * Prices come from PPF_PACKAGES (which reads lib/pricing.ts), and the Service
 * schema on /ppf is built from the same list, so markup and text agree.
 */
const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export default function PPFAtAGlance() {
  const facts: { term: string; detail: React.ReactNode }[] = [
    {
      term: 'Price',
      detail: (
        <ul className="space-y-1.5">
          {PPF_PACKAGES.map((pkg) => (
            <li key={pkg.id}>
              <span className="text-white">{pkg.name}</span> — {usd(pkg.price)}
              {pkg.priceMax ? `–${usd(pkg.priceMax)}` : ''}
              <span className="text-[#DADADA]/60">
                {' '}
                ({pkg.inclusions.filter((i) => !/warranty/i.test(i)).join(', ')})
              </span>
            </li>
          ))}
          <li className="text-[#DADADA]/60">
            The price depends on the vehicle class: Tesla, sedan or coupe, SUV, or exotic and large
            SUV. The <a href="#packages" className="underline underline-offset-2 hover:text-[#9FFE0A]">table below</a> lists every class.
          </li>
        </ul>
      ),
    },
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
    {
      term: 'Where',
      detail: (
        <>
          {STUDIO.address}, on the Hackensack–Lodi line in Bergen County. {STUDIO.hours}.{' '}
          <a href={STUDIO.phoneHref} className="underline underline-offset-2 hover:text-[#9FFE0A]" data-cta="ppf_glance_call">
            {STUDIO.phone}
          </a>{' '}
          or{' '}
          <Link href="/book" className="underline underline-offset-2 hover:text-[#9FFE0A]" data-cta="ppf_glance_book">
            book a drop-off
          </Link>
          .
        </>
      ),
    },
  ]

  return (
    <section
      className="bg-[#1A292E] border-t border-slate-800"
      aria-labelledby="ppf-glance-heading"
      data-track-section="ppf_glance"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <p className="text-[#9FFE0A] font-roboto text-sm tracking-[0.2em] uppercase mb-3">
          ✦ The Short Answer
        </p>
        <h2
          id="ppf-glance-heading"
          className="font-kanit font-bold text-white text-3xl lg:text-4xl leading-tight mb-6"
        >
          Paint Protection Film (Clear Bra) in Hackensack, NJ
        </h2>
        <p className="font-roboto text-[#DADADA] text-base leading-relaxed mb-10 max-w-3xl">
          Paint protection film — also called PPF or clear bra — is a clear, self-healing film laid over
          the factory clear coat. It takes the stone chips, wash scratches and road salt instead of the
          paint, and a paint-depth gauge still reads factory-original under it. HAUT Flagship Studio is
          the film manufacturer&apos;s own studio and installs it at 361 NJ-17 in Hackensack.
        </p>
        <dl className="divide-y divide-white/10 border-y border-white/10">
          {facts.map((f) => (
            <div key={f.term} className="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-1 sm:gap-6 py-5">
              <dt className="font-kanit font-semibold text-[#9FFE0A] text-sm tracking-widest uppercase">
                {f.term}
              </dt>
              <dd className="font-roboto text-[#DADADA] text-sm sm:text-base leading-relaxed">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
