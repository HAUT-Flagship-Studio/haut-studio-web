import Link from 'next/link'
import type { ReactNode } from 'react'
import { STUDIO, type PackageItem } from '@/lib/data'

/**
 * The short answer under a service page's hero: what the service is, what it
 * costs, the facts an owner asks before calling, and where the studio is — in
 * plain sentences a search engine or an AI assistant can quote.
 *
 * Why it exists (2026-12-13, Search Console 90 days): Google answered
 * "ppf near me", "car paint protection film", "clear bra" with the homepage at
 * positions 1–8 and /ppf at 30–70; /ppf never said "clear bra". The same block
 * went on /window-tint for "car window tinting near me" (position ~20).
 *
 * Price rows come from the page's packages, which read lib/pricing.ts, so the
 * text, the package cards and any Service schema built from the same list
 * cannot disagree. Only facts already stated elsewhere on the site go in
 * `facts` — no turnaround or warranty the owner has not confirmed.
 */
const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export type GlanceFact = { term: string; detail: ReactNode }

export default function ServiceAtAGlance({
  track,
  heading,
  intro,
  packages,
  priceNote,
  facts,
  service,
}: {
  /** data-track-section and data-cta prefix, e.g. "ppf_glance" */
  track: string
  heading: string
  intro: ReactNode
  packages: PackageItem[]
  priceNote: ReactNode
  facts: GlanceFact[]
  /** "PPF", "window tint" — closes the Where line */
  service: string
}) {
  const rows: GlanceFact[] = [
    {
      term: 'Price',
      detail: (
        <ul className="space-y-1.5">
          {packages.map((pkg) => (
            <li key={pkg.id}>
              <span className="text-white">{pkg.name}</span> — {usd(pkg.price)}
              {pkg.priceMax && pkg.priceMax !== pkg.price ? `–${usd(pkg.priceMax)}` : ''}
              <span className="text-[#DADADA]/60">
                {' '}
                ({pkg.inclusions.filter((i) => !/warranty/i.test(i)).join(', ')})
              </span>
            </li>
          ))}
          <li className="text-[#DADADA]/60">{priceNote}</li>
        </ul>
      ),
    },
    ...facts,
    {
      term: 'Where',
      detail: (
        <>
          {STUDIO.address}, on the Hackensack–Lodi line in Bergen County. {STUDIO.hours}.{' '}
          <a href={STUDIO.phoneHref} className="underline underline-offset-2 hover:text-[#9FFE0A]" data-cta={`${track}_call`}>
            {STUDIO.phone}
          </a>{' '}
          or{' '}
          <Link href="/book" className="underline underline-offset-2 hover:text-[#9FFE0A]" data-cta={`${track}_book`}>
            book a drop-off
          </Link>{' '}
          for {service}.
        </>
      ),
    },
  ]

  return (
    <section
      className="bg-[#1A292E] border-t border-slate-800"
      aria-labelledby={`${track}-heading`}
      data-track-section={track}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <p className="text-[#9FFE0A] font-roboto text-sm tracking-[0.2em] uppercase mb-3">
          ✦ The Short Answer
        </p>
        <h2
          id={`${track}-heading`}
          className="font-kanit font-bold text-white text-3xl lg:text-4xl leading-tight mb-6"
        >
          {heading}
        </h2>
        <p className="font-roboto text-[#DADADA] text-base leading-relaxed mb-10 max-w-3xl">{intro}</p>
        <dl className="divide-y divide-white/10 border-y border-white/10">
          {rows.map((f) => (
            <div key={f.term} className="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-1 sm:gap-6 py-5">
              <dt className="font-kanit font-semibold text-[#9FFE0A] text-sm tracking-widest uppercase">{f.term}</dt>
              <dd className="font-roboto text-[#DADADA] text-sm sm:text-base leading-relaxed">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
