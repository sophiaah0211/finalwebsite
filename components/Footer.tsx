import Image from 'next/image'
import { getSourceLabel } from '@/lib/sources'

const sources = [
  {
    title: 'Texas Roadhouse 2025 10-K',
    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
    detail: 'Primary source for company history, leadership, business model, footprint, revenue, margins, earnings, and restaurant counts.',
  },
  {
    title: 'Customer Survey Analysis',
    href: '/sources/Customer%20Survey%20Analysis.pdf',
    detail: 'Used for survey ratings, visit frequency, value perception, and customer language.',
  },
  {
    title: 'Interview Question TXRH',
    href: '/sources/Interview%20Question%20TXRH.pdf',
    detail: 'Used for the three current Texas Roadhouse server interviews and recommendation cues tied to steak accuracy, waits, value offers, and waitlist friction.',
  },
  {
    title: 'TR Manager Interview',
    href: '/sources/TR%20Manager%20Interview%20%E2%80%94%20Transcript%20%26%20Analysis.docx',
    detail: 'Used for the Fort Collins operations manager interview on value positioning, commodity pressure, wait management, training, and casual-dining competition.',
  },
  {
    title: 'Apify Reviews Workbook',
    href: '/sources/Apify%20reviews.xlsx',
    detail: 'Used for the 1,000-review analysis, state scorecard, complaint counts, wait-time distribution, and customer quotes.',
  },
  {
    title: 'TXRH Stock Analysis Workbook',
    href: '/sources/TXRH%20Stock%20Analysis.xlsx',
    detail: 'Used for supporting market context including long-run stock growth, pullback from peak, volatility, dividend yield, and seasonal return patterns.',
  },
  {
    title: 'Texas Roadhouse External Analysis',
    href: '/sources/Texas_Roadhouse_External_Analysis.pptx',
    detail: 'Used for industry size, industry margin context, labor share, and peer positioning in casual dining.',
  },
  {
    title: 'Texas Roadhouse Presentation',
    href: '/sources/Texas_Roadhouse_Presentation.pptx',
    detail: 'Used for supporting company, culture, analyst-rating, and recent-event context where it matched the broader evidence base.',
  },
  {
    title: 'TX Roadhouse Presentation',
    href: '/sources/TX%20Roadhouse%20Presentation.pptx',
    detail: 'Used as an additional presentation reference for recent events, competitive framing, and strategic assessment language.',
  },
  {
    title: 'TXRH Financials Workbook',
    href: '/sources/TXRH%20Financials%20excel.xlsx',
    detail: 'Used for balance sheet, free cash flow, valuation ratios, unit economics, and long-run financial trend data.',
  },
  {
    title: 'TXRH Financial Analysis',
    href: '/sources/TXRH_Financial_Analysis.pptx',
    detail: 'Used for cash flow, leverage, lease, capex, and capital allocation interpretation tied to the 2025 results.',
  },
  {
    title: 'Texas Roadhouse Made From Scratch',
    href: 'https://www.texasroadhouse.com/made-from-scratch',
    detail: 'Used for the on-page fun fact about fresh-baked rolls and for supporting details on the brand’s made-from-scratch food positioning.',
  },
  {
    title: 'Texas Roadhouse Our Story',
    href: 'https://nomnom-prod.texasroadhouse.com/about-us',
    detail: 'Used for official brand history and the on-page fact about Texas Roadhouse hand-cut steaks being fresh and never frozen.',
  },
]

export default function Footer() {
  return (
    <footer className="pb-12 pt-4">
      <div className="section-shell">
        <div className="mt-2 flex justify-center">
          <div className="w-full max-w-[22rem] rounded-[1.6rem] border border-[rgba(130,85,45,0.14)] bg-[rgba(255,250,244,0.82)] px-4 py-4 shadow-[0_14px_30px_rgba(85,51,24,0.1)] md:px-5">
            <div className="rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-white/94 p-3">
              <div className="overflow-hidden rounded-[1.1rem] border border-[rgba(130,85,45,0.1)] bg-[rgba(255,248,233,0.84)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/interviews/cam-the-ram-1.png"
                    alt="Cam the Ram at Texas Roadhouse with dinner"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.22em] text-[rgba(114,75,39,0.82)]">
              Cam the Ram signs off on the Texas Roadhouse fix
            </p>
          </div>
        </div>

        <div className="mt-8 paper-card overflow-hidden">
          <div className="border-b border-[rgba(130,85,45,0.12)] px-6 py-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--red)]">Sources and citations</p>
          </div>

          <div className="grid gap-px bg-[rgba(130,85,45,0.08)] md:grid-cols-2">
            {sources.map((source, index) => (
              <div key={source.title} className="bg-white/92 px-6 py-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-display text-3xl text-[var(--ink)] no-underline hover:text-[var(--red)]"
                >
                  {getSourceLabel(source.href, source.title)}
                </a>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{source.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-[var(--ink)] px-6 py-4 text-center text-[11px] uppercase tracking-[0.24em] text-[#f0dcc7]">
            Evidence base used throughout the site
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="w-full max-w-[28rem] rounded-[1.6rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,250,244,0.76)] px-4 py-5 shadow-[0_14px_30px_rgba(85,51,24,0.08)]">
            <div className="mx-auto max-w-[24rem] rounded-[1.75rem] border border-[rgba(130,85,45,0.1)] bg-white/94 p-4 shadow-[0_14px_28px_rgba(85,51,24,0.08)]">
              <div className="overflow-hidden rounded-[1.4rem] border border-[rgba(130,85,45,0.1)] bg-[rgba(255,248,233,0.84)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/interviews/txrh-bottom-surprise.png"
                    alt="A final Texas Roadhouse stop inside the restaurant"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-center text-[10px] uppercase tracking-[0.22em] text-[rgba(114,75,39,0.82)]">
                One last roadhouse stop
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
