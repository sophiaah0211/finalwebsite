'use client'

import { useMemo, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { geoAlbersUsa, geoPath } from 'd3-geo'
import { feature, mesh } from 'topojson-client'
import usAtlas from 'us-atlas/states-10m.json'
import { getSourceLabel } from '@/lib/sources'
import RollsAccent from '@/components/RollsAccent'
import SourceLinks from '@/components/SourceLinks'
import ServerAvatar from '@/components/ServerAvatar'
import FunFactBadge from '@/components/FunFactBadge'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  CITY_DATA,
  EARNINGS_DATA,
  FINANCIAL_WATCHPOINTS,
  GUEST_QUOTES,
  INTERVIEW_DATA,
  MARGIN_DATA,
  PRICE_PERCEPTION_DATA,
  PROBLEMS_DATA,
  REVENUE_DATA,
  STOCK_DASHBOARD,
  STOCK_SIGNALS,
  STRENGTHS_DATA,
  SURVEY_DATA,
  SYSTEM_SCALE_DATA,
  VALIDATION_STACK,
  WAIT_TIME_DATA,
} from '@/lib/data'

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 34, scale: 0.975, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.82, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const tooltipStyle = {
  background: 'rgba(255,252,246,0.96)',
  border: '1px solid rgba(130,85,45,0.18)',
  borderRadius: '16px',
  color: '#2c2019',
  boxShadow: '0 18px 50px rgba(85,51,24,0.12)',
}

const receiptTabs = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'margins', label: 'Margins' },
  { id: 'earnings', label: 'Earnings' },
  { id: 'pricing', label: 'Price signal' },
]

const chartText = {
  tick: '#6f594a',
  red: '#bf3d28',
  orange: '#df7a2f',
  gold: '#f3b23c',
  brown: '#82552d',
  tan: '#cfac83',
}

const proofThemes = [
  {
    id: 'steak',
    label: 'Steak accuracy',
    eyebrow: 'Brand promise',
    title: 'The core item gets judged hardest',
    summary:
      'The most repeated miss is also the one guests notice fastest. When steak temperature is wrong, Texas Roadhouse is not just losing a plate. It is missing on the thing the concept is built around.',
    cards: [
      {
        label: 'Review workbook',
        headline: '52 steak cook issues lead the complaint list',
        body: 'The review analysis puts steak doneness ahead of every other negative theme, which makes it the clearest recurring operating miss in the sample.',
        sources: [
          { href: '/sources/Apify%20reviews.xlsx', label: 'Apify Reviews Workbook' },
        ],
      },
      {
        label: 'Server interview',
        headline: 'Grace names temperature as the complaint she hears most',
        body: 'The interview does not add a new issue. It confirms the same one already showing up in the review data from the guest side.',
        sources: [
          { href: '/sources/Interview%20Question%20TXRH.pdf', label: 'Interview Question TXRH' },
        ],
      },
      {
        label: 'Financial view',
        headline: 'Remakes matter more when food cost and margins are moving the wrong way',
        body: 'The financial analysis shows food and beverage cost at 35.0% of sales in 2025 while restaurant margin narrowed, leaving less room for preventable kitchen waste.',
        sources: [
          { href: '/sources/TXRH_Financial_Analysis.pptx', label: 'TXRH Financial Analysis' },
          { href: '/sources/Texas%20Roadhouse%2010k%20report.pdf', label: 'Texas Roadhouse 2025 10-K' },
        ],
      },
      {
        label: 'Company context',
        headline: 'Steak is the center of the offer',
        body: 'The company and presentation materials frame hand-cut steaks as a core part of the concept, so misses here are harder to hide than smaller service errors.',
        sources: [
          { href: '/sources/Texas_Roadhouse_Presentation.pptx', label: 'Texas Roadhouse Presentation' },
          { href: '/sources/TX%20Roadhouse%20Presentation.pptx', label: 'TX Roadhouse Presentation' },
        ],
      },
    ],
  },
  {
    id: 'waits',
    label: 'Quoted waits',
    eyebrow: 'Capacity pressure',
    title: 'The host stand can undo the value story',
    summary:
      'Waits are not unusual for a busy restaurant. The problem is when the quote, the actual wait, and the guest expectation stop matching. That is where frustration starts to feel like a trust issue.',
    cards: [
      {
        label: 'Review workbook',
        headline: 'Wait complaints show up repeatedly, including 22 mentions of 1+ hour waits',
        body: 'The review data shows that queue frustration is not isolated to a single store or one rough night.',
        sources: [
          { href: '/sources/Apify%20reviews.xlsx', label: 'Apify Reviews Workbook' },
        ],
      },
      {
        label: 'Server interview',
        headline: 'Kayla points to game-day spikes and long waits',
        body: 'Her interview gives store-level context for when the wait issue gets worse and why the guest feels it so clearly.',
        sources: [
          { href: '/sources/Interview%20Question%20TXRH.pdf', label: 'Interview Question TXRH' },
        ],
      },
      {
        label: 'Survey check',
        headline: '31% of respondents were first-time visitors',
        body: 'A first impression has more weight when so many guests are still early in the relationship with the brand.',
        sources: [
          { href: '/sources/Customer%20Survey%20Analysis.pdf', label: 'Customer Survey Analysis' },
        ],
      },
      {
        label: 'External context',
        headline: 'Guests have options when value and convenience slip',
        body: 'The external analysis frames casual dining as a competitive, value-sensitive category, which means long or poorly managed waits can push diners to alternatives.',
        sources: [
          { href: '/sources/Texas_Roadhouse_External_Analysis.pptx', label: 'Texas Roadhouse External Analysis' },
          { href: '/sources/Texas%20Roadhouse%2010k%20report.pdf', label: 'Texas Roadhouse 2025 10-K' },
        ],
      },
    ],
  },
  {
    id: 'value',
    label: 'Value trust',
    eyebrow: 'Guest perception',
    title: 'Guests still believe in the value story, but not automatically',
    summary:
      'Texas Roadhouse still benefits from a strong value reputation. The evidence is better read as “worth protecting” than “too strong to break.”',
    cards: [
      {
        label: 'Survey scores',
        headline: 'Bang for buck still leads at 3.9 out of 5',
        body: 'The survey keeps the value story intact, but the number is solid rather than untouchable, which matters if experience quality slips.',
        sources: [
          { href: '/sources/Customer%20Survey%20Analysis.pdf', label: 'Customer Survey Analysis' },
        ],
      },
      {
        label: 'Review workbook',
        headline: 'Value shows up as a strength, but the highest price bucket rates much lower',
        body: 'Positive review language still includes value for money, while the $100+ bucket drops to a 3.59 food rating in the pricing view.',
        sources: [
          { href: '/sources/Apify%20reviews.xlsx', label: 'Apify Reviews Workbook' },
        ],
      },
      {
        label: 'External context',
        headline: 'Consumer trade-down risk is already part of the industry picture',
        body: 'The external analysis flags value sensitivity and lower-income budget pressure, which makes Texas Roadhouse’s mid-priced positioning an advantage worth protecting.',
        sources: [
          { href: '/sources/Texas_Roadhouse_External_Analysis.pptx', label: 'Texas Roadhouse External Analysis' },
        ],
      },
      {
        label: 'Market lens',
        headline: 'The market still rewards growth, but not careless erosion of the concept',
        body: 'The stock workbook supports the idea that investors still expect durable same-store performance, not a short-lived price-driven bump.',
        sources: [
          { href: '/sources/TXRH%20Stock%20Analysis.xlsx', label: 'TXRH Stock Analysis Workbook' },
        ],
      },
    ],
  },
  {
    id: 'scale',
    label: 'Scale discipline',
    eyebrow: 'Operating model',
    title: 'Growth is a strength until consistency drifts',
    summary:
      'The company is large enough that execution problems do not stay local for long. That is why the scale story and the operating story have to be read together.',
    cards: [
      {
        label: '10-K base',
        headline: '816 restaurants and about 101,000 employees create a very large operating platform',
        body: 'With 714 company-owned locations, the burden of consistency sits mostly inside the company rather than being pushed out to franchisees.',
        sources: [
          { href: '/sources/Texas%20Roadhouse%2010k%20report.pdf', label: 'Texas Roadhouse 2025 10-K' },
        ],
      },
      {
        label: 'Financial workbook',
        headline: '$8.7M AUV and $342M in free cash flow show the system is productive',
        body: 'Those numbers strengthen the idea that Texas Roadhouse has a real engine. They also raise the cost of letting execution weaken as the base expands.',
        sources: [
          { href: '/sources/TXRH%20Financials%20excel.xlsx', label: 'TXRH Financials Workbook' },
          { href: '/sources/TXRH_Financial_Analysis.pptx', label: 'TXRH Financial Analysis' },
        ],
      },
      {
        label: 'Stock workbook',
        headline: 'The pullback from peak shows investors are rechecking how much future growth is priced in',
        body: 'That does not erase the long-run stock story. It does suggest the market is sensitive to whether growth stays efficient and believable.',
        sources: [
          { href: '/sources/TXRH%20Stock%20Analysis.xlsx', label: 'TXRH Stock Analysis Workbook' },
        ],
      },
      {
        label: 'Presentation decks',
        headline: 'The culture and growth story only hold if stores keep delivering the basics',
        body: 'Both presentation decks emphasize people-first culture, comp growth, and brand consistency, which makes store-level follow-through part of the strategy rather than a side note.',
        sources: [
          { href: '/sources/Texas_Roadhouse_Presentation.pptx', label: 'Texas Roadhouse Presentation' },
          { href: '/sources/TX%20Roadhouse%20Presentation.pptx', label: 'TX Roadhouse Presentation' },
        ],
      },
    ],
  },
] as const

const STATE_FIPS: Record<string, string> = {
  WA: '53',
  CA: '06',
  AZ: '04',
  CO: '08',
  TX: '48',
  IN: '18',
  OH: '39',
  PA: '42',
  NC: '37',
  FL: '12',
}

const MARKET_LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor?: 'start' | 'middle' | 'end' }
> = {
  WA: { dx: 0, dy: -22, anchor: 'middle' },
  CA: { dx: 0, dy: 30, anchor: 'middle' },
  AZ: { dx: 0, dy: -20, anchor: 'middle' },
  CO: { dx: 0, dy: -20, anchor: 'middle' },
  TX: { dx: 0, dy: -22, anchor: 'middle' },
  IN: { dx: -20, dy: -18, anchor: 'end' },
  OH: { dx: 0, dy: -20, anchor: 'middle' },
  PA: { dx: 20, dy: -18, anchor: 'start' },
  NC: { dx: 0, dy: -22, anchor: 'middle' },
  FL: { dx: 0, dy: -20, anchor: 'middle' },
}

function HeatMapCard() {
  const stateScores = [...CITY_DATA].sort((a, b) => {
      if (b.composite !== a.composite) return b.composite - a.composite
      return a.stateName.localeCompare(b.stateName)
    })
  const [selectedState, setSelectedState] = useState(stateScores[0]?.state ?? 'CA')

  const scoreColor = (score: number) => {
    if (score >= 4.4) return '#bf3d28'
    if (score >= 4.25) return '#df7a2f'
    if (score >= 4.1) return '#f3b23c'
    return '#cfac83'
  }

  const scoreBand = (score: number) => {
    if (score >= 4.4) return '4.40 and up'
    if (score >= 4.25) return '4.25 to 4.39'
    if (score >= 4.1) return '4.10 to 4.24'
    return 'Below 4.10'
  }

  const mapData = useMemo(() => {
    const atlas = usAtlas as any
    const nationFeature = feature(atlas, atlas.objects.nation) as any
    const stateFeatures = (feature(atlas, atlas.objects.states) as any).features as any[]
    const projection = geoAlbersUsa().fitSize([920, 500], nationFeature)
    const path = geoPath(projection)
    const stateBorders = mesh(atlas, atlas.objects.states, (a: any, b: any) => a !== b) as any

    const renderedStates = stateFeatures
      .map((item) => ({
        id: String(item.id).padStart(2, '0'),
        name: item.properties?.name ?? '',
        d: path(item) ?? '',
      }))
      .filter((item) => item.d)

    const markers = stateScores
      .map((item) => {
        const stateId = STATE_FIPS[item.state]
        const stateFeature = stateFeatures.find((entry) => String(entry.id).padStart(2, '0') === stateId)
        if (!stateFeature) return null

        const [x, y] = path.centroid(stateFeature)
        if (!Number.isFinite(x) || !Number.isFinite(y)) return null

        const labelOffset = MARKET_LABEL_OFFSETS[item.state] ?? { dx: 0, dy: -18, anchor: 'middle' as const }

        return {
          ...item,
          stateId,
          x,
          y,
          labelX: x + labelOffset.dx,
          labelY: y + labelOffset.dy,
          anchor: labelOffset.anchor ?? 'middle',
        }
      })
      .filter(Boolean) as Array<
        (typeof stateScores)[number] & {
          stateId: string
          x: number
          y: number
          labelX: number
          labelY: number
          anchor: 'start' | 'middle' | 'end'
        }
      >

    return {
      nationPath: path(nationFeature) ?? '',
      borderPath: path(stateBorders) ?? '',
      renderedStates,
      markers,
    }
  }, [stateScores])

  const selectedStateData = mapData.markers.find((item) => item.state === selectedState) ?? mapData.markers[0]
  const selectedRank =
    new Set(
      stateScores
        .filter((item) => item.composite > selectedStateData.composite)
        .map((item) => item.composite),
    ).size + 1

  return (
    <div className="ticket-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Sampled U.S. markets</p>
          <h3 className="mt-2 font-display text-3xl">Directional sentiment map</h3>
        </div>
        <span className="poster-label">10 workbook locations</span>
      </div>

      <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
        This is a directional map built from the 10 locations in the review workbook. Hover a market
        marker to compare the sampled locations. It should still be read as a sampled comparison, not a full
        nationwide census.
      </p>

      <div className="mt-6 rounded-[1.45rem] border border-[rgba(130,85,45,0.12)] bg-white/74 p-4">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.18fr)_320px] xl:items-start">
          <div>
            <div
              className="relative overflow-hidden rounded-[1.25rem] border border-[rgba(130,85,45,0.1)] bg-[linear-gradient(180deg,rgba(255,252,246,0.96),rgba(255,245,230,0.92))] p-4 md:p-5"
              role="group"
              aria-label="Interactive sampled U.S. sentiment map"
            >
              <div className="absolute inset-x-20 top-4 h-20 rounded-full bg-[radial-gradient(circle,rgba(255,213,124,0.16),rgba(255,213,124,0))] blur-2xl" />

              <svg viewBox="0 0 920 500" className="relative z-[1] h-auto w-full" aria-hidden="true">
                <path
                  d={mapData.nationPath}
                  fill="rgba(241,228,204,0.58)"
                  stroke="rgba(130,85,45,0.18)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                <g>
                  {mapData.renderedStates.map((item) => {
                    const sampledMarket = mapData.markers.find((entry) => entry.stateId === item.id)
                    const fill = sampledMarket
                      ? scoreColor(sampledMarket.composite)
                      : 'rgba(255,248,233,0.18)'
                    const opacity = sampledMarket
                      ? selectedState === sampledMarket.state
                        ? 0.16
                        : 0.08
                      : 0.03

                    return (
                      <path
                        key={item.id}
                        d={item.d}
                        fill={fill}
                        fillOpacity={opacity}
                        stroke="none"
                      />
                    )
                  })}
                </g>

                <path
                  d={mapData.borderPath}
                  fill="none"
                  stroke="rgba(130,85,45,0.3)"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                <g opacity="0.55">
                  <path
                    d={mapData.markers.map((item) => `${item === mapData.markers[0] ? 'M' : 'L'} ${item.x} ${item.y}`).join(' ')}
                    fill="none"
                    stroke="rgba(130,85,45,0.12)"
                    strokeWidth="1.6"
                    strokeDasharray="5 9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                <g>
                  {mapData.markers.map((item) => (
                    <g
                      key={item.state}
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setSelectedState(item.state)}
                      onFocus={() => setSelectedState(item.state)}
                      onClick={() => setSelectedState(item.state)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setSelectedState(item.state)
                        }
                      }}
                      className="cursor-pointer"
                      aria-label={`${item.stateName}, score ${item.composite.toFixed(2)}`}
                    >
                      {selectedState === item.state && (
                        <>
                          <circle
                            cx={item.x}
                            cy={item.y}
                            r="25"
                            fill={scoreColor(item.composite)}
                            opacity="0.12"
                          />
                          <circle
                            cx={item.x}
                            cy={item.y}
                            r="18"
                            fill={scoreColor(item.composite)}
                            opacity="0.1"
                          />
                        </>
                      )}
                      <line
                        x1={item.x}
                        y1={item.y}
                        x2={item.labelX}
                        y2={item.labelY + 6}
                        stroke={
                          selectedState === item.state
                            ? 'rgba(130,85,45,0.3)'
                            : 'rgba(130,85,45,0.14)'
                        }
                        strokeWidth={selectedState === item.state ? 1.8 : 1.2}
                        strokeLinecap="round"
                      />
                      <circle
                        cx={item.x}
                        cy={item.y}
                        r={selectedState === item.state ? 8.75 : 7.2}
                        fill={scoreColor(item.composite)}
                        stroke="#fffdf8"
                        strokeWidth={selectedState === item.state ? 4.2 : 3.4}
                        filter={
                          selectedState === item.state
                            ? 'drop-shadow(0 10px 16px rgba(44,32,25,0.16))'
                            : 'drop-shadow(0 6px 10px rgba(44,32,25,0.1))'
                        }
                      />
                      <circle cx={item.x} cy={item.y} r="2.35" fill="#fffdf8" />
                      <text
                        x={item.labelX}
                        y={item.labelY}
                        textAnchor={item.anchor}
                        fontSize={selectedState === item.state ? '15.5' : '13.5'}
                        fontWeight="700"
                        fill={selectedState === item.state ? '#2c2019' : '#7a573b'}
                        style={{ letterSpacing: '0.04em' }}
                      >
                        {item.state}
                      </text>
                      <title>{`${item.stateName}: ${item.composite.toFixed(2)}`}</title>
                    </g>
                  ))}
                </g>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-[var(--ink-soft)]">
              {[
                { label: '4.40 and up', color: '#bf3d28' },
                { label: '4.25 to 4.39', color: '#df7a2f' },
                { label: '4.10 to 4.24', color: '#f3b23c' },
                { label: 'Below 4.10', color: '#cfac83' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/80"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-[1.25rem] border border-[rgba(130,85,45,0.1)] bg-white/72 p-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--brown)]">Workbook markets</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
                {stateScores.map((item) => (
                  <button
                    key={item.state}
                    type="button"
                    onMouseEnter={() => setSelectedState(item.state)}
                    onFocus={() => setSelectedState(item.state)}
                    onClick={() => setSelectedState(item.state)}
                    className={`rounded-[1rem] border px-4 py-3 text-left transition ${
                      selectedState === item.state
                        ? 'border-[rgba(191,61,40,0.16)] bg-[rgba(191,61,40,0.08)] shadow-[0_10px_24px_rgba(85,51,24,0.08)]'
                        : 'border-[rgba(130,85,45,0.1)] bg-white/78 hover:bg-white'
                    }`}
                    aria-pressed={selectedState === item.state}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/80"
                            style={{ background: scoreColor(item.composite) }}
                            aria-hidden="true"
                          />
                          <span className="block text-base font-semibold leading-5 text-[var(--ink)]">
                            {item.stateName}
                          </span>
                        </div>
                        <span className="mt-2 block text-[10px] uppercase tracking-[0.16em] text-[var(--brown)]">
                          {scoreBand(item.composite)}
                        </span>
                      </div>
                      <span className="shrink-0 font-display text-2xl text-[var(--red)]">
                        {item.composite.toFixed(2)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col gap-4">
            <div className="rounded-[1.25rem] border border-[rgba(130,85,45,0.1)] bg-[rgba(255,252,247,0.94)] p-5 shadow-[0_18px_40px_rgba(85,51,24,0.08)]">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">Market selected</p>
              <p className="mt-2 font-display text-4xl text-[var(--ink)]">{selectedStateData.stateName}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-[1rem] bg-[rgba(255,248,233,0.84)] px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--brown)]">Composite score</p>
                  <p className="mt-1 font-display text-2xl text-[var(--red)]">{selectedStateData.composite.toFixed(2)}</p>
                </div>
                <div className="rounded-[1rem] bg-[rgba(255,248,233,0.84)] px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--brown)]">Sample rank</p>
                  <p className="mt-1 font-display text-2xl text-[var(--red)]">#{selectedRank}</p>
                </div>
              </div>

              <div className="mt-3 rounded-[1rem] bg-white/84 px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--brown)]">Score band</p>
                <div className="mt-2 flex items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/90"
                    style={{ background: scoreColor(selectedStateData.composite) }}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-[var(--ink)]">{scoreBand(selectedStateData.composite)}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                Hover or click a market marker to compare the 10 workbook locations. Tied scores share
                the same sample rank.
              </p>
            </div>
          </div>
        </div>
      </div>

      <SourceLinks
        items={[
          {
            href: '/sources/Apify%20reviews.xlsx',
            label: 'Apify Reviews Workbook',
          },
        ]}
      />
    </div>
  )
}

export default function TheEvidence() {
  const [activeTab, setActiveTab] = useState('revenue')
  const [activeProofTheme, setActiveProofTheme] = useState<(typeof proofThemes)[number]['id']>('steak')
  const [playingVoice, setPlayingVoice] = useState<string | null>(null)
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({})

  const selectedProofTheme =
    proofThemes.find((theme) => theme.id === activeProofTheme) ?? proofThemes[0]

  const sortedCities = [...CITY_DATA].sort((a, b) => b.composite - a.composite)
  const managerInterview =
    INTERVIEW_DATA.find((item) => item.role.toLowerCase().includes('manager')) ?? null
  const serverInterviews = INTERVIEW_DATA.filter(
    (item) => !item.role.toLowerCase().includes('manager'),
  )

  const stopAllAudio = (except?: string) => {
    Object.entries(audioRefs.current).forEach(([name, audio]) => {
      if (!audio || name === except) return
      audio.pause()
      audio.currentTime = 0
    })
  }

  const startPreview = async (name: string) => {
    const audio = audioRefs.current[name]
    if (!audio) return

    stopAllAudio(name)
    try {
      audio.currentTime = 0
      await audio.play()
      setPlayingVoice(name)
    } catch {
      setPlayingVoice(null)
    }
  }

  const stopPreview = (name: string) => {
    const audio = audioRefs.current[name]
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
    setPlayingVoice((current) => (current === name ? null : current))
  }

  const togglePreview = async (name: string) => {
    const audio = audioRefs.current[name]
    if (!audio) return

    if (!audio.paused) {
      stopPreview(name)
      return
    }

    await startPreview(name)
  }

  const renderInterviewCard = (
    item: (typeof INTERVIEW_DATA)[number],
    className = '',
  ) => (
    <div
      key={item.name}
      className={`rounded-[1.35rem] border border-[rgba(130,85,45,0.14)] bg-white/72 p-4 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-4">
          <button
            type="button"
            className="rounded-full border-0 bg-transparent p-0"
            aria-label={
              item.audio ? `Play ${item.name}'s interview clip` : `${item.name} interview clip coming soon`
            }
            onMouseEnter={() => {
              if (item.audio) void startPreview(item.name)
            }}
            onMouseLeave={() => {
              if (item.audio) stopPreview(item.name)
            }}
            onFocus={() => {
              if (item.audio) void startPreview(item.name)
            }}
            onBlur={() => {
              if (item.audio) stopPreview(item.name)
            }}
            onClick={() => {
              if (item.audio) void togglePreview(item.name)
            }}
          >
            <ServerAvatar
              person={item.avatar as 'alexia' | 'grace' | 'kayla' | 'noelle'}
              isSpeaking={playingVoice === item.name}
            />
          </button>

          <div>
            <p className="font-semibold text-[var(--ink)]">{item.name}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--red)]">{item.role}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--brown)]">{item.location}</p>
          </div>
        </div>
      </div>

      <div className="voice-card mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--red)]">{item.clipLabel}</p>
            <p className="mt-1 font-semibold text-[var(--ink)]">{item.clipTitle}</p>
          </div>
          <span className={`voice-pill ${playingVoice === item.name ? 'is-playing' : ''}`}>
            {item.audio ? (playingVoice === item.name ? 'Speaking' : 'Hover to hear') : 'Audio to add'}
          </span>
        </div>
        <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.clipSummary}</p>
        {item.audio ? (
          <>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--brown)]">
              Hover over the avatar to hear the clip. Tap on mobile.
            </p>
            <audio
              ref={(node) => {
                audioRefs.current[item.name] = node
              }}
              preload="metadata"
              className="hidden"
              onPlay={() => setPlayingVoice(item.name)}
              onPause={() => setPlayingVoice((current) => (current === item.name ? null : current))}
              onEnded={() => {
                const audio = audioRefs.current[item.name]
                if (audio) {
                  audio.currentTime = 0
                }
                setPlayingVoice((current) => (current === item.name ? null : current))
              }}
            >
              <source src={item.audio} type="audio/mp4" />
            </audio>
          </>
        ) : (
          <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--brown)]">
            Best transcript clip to turn into hover audio.
          </p>
        )}
      </div>

      <div className="mt-4 grid gap-3">
        <div className="rounded-2xl bg-[rgba(255,212,92,0.18)] px-4 py-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">
            {item.lensLabel ?? 'Typical guest mix'}
          </p>
          <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.audience}</p>
        </div>
        <div className="rounded-2xl bg-[rgba(191,61,40,0.06)] px-4 py-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--red)]">
            {item.complaintLabel ?? 'Top complaint heard'}
          </p>
          <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.complaint}</p>
        </div>
        <div className="rounded-2xl bg-white px-4 py-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">
            {item.popularLabel ?? 'Popular order'}
          </p>
          <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.popularOrder}</p>
        </div>
        <div className="rounded-2xl bg-[rgba(255,248,233,0.86)] px-4 py-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">
            {item.recommendationLabel ?? 'Idea worth testing'}
          </p>
          <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.recommendation}</p>
        </div>
      </div>
    </div>
  )

  return (
    <section id="evidence" className="scroll-mt-24 pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="section-shell">
        <RollsAccent />

        <FadeIn>
          <span className="eyebrow mt-4">Taking a Look at the Receipts</span>
          <div className="mt-5">
            <h2 className="section-title">
              The evidence is strongest
              <span className="block text-[var(--red)]">when the sources agree</span>
            </h2>
            <p className="section-copy mt-6">
              The financials, survey, review mining, and employee interviews align around the same
              story. Growth is real, but the guest-facing weak spots are real too.
            </p>
            <SourceLinks
              className="mt-5"
              items={[
                {
                  href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                  label: 'Texas Roadhouse 2025 10-K',
                },
                {
                  href: '/sources/Customer%20Survey%20Analysis.pdf',
                  label: 'Customer Survey Analysis',
                },
                {
                  href: '/sources/Interview%20Question%20TXRH.pdf',
                  label: 'Interview Question TXRH',
                },
                {
                  href: '/sources/Apify%20reviews.xlsx',
                  label: 'Apify Reviews Workbook',
                },
              ]}
            />
          </div>
        </FadeIn>

        <div className="mt-10 grid items-start gap-6 xl:grid-cols-[1.04fr_0.96fr]">
          <div className="grid content-start gap-6">
            <FadeIn delay={0.06}>
              <div className="ticket-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Financial receipts</p>
                    <h3 className="mt-2 font-display text-3xl">Revenue is rising even as execution concerns persist</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {receiptTabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={activeTab === tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                          activeTab === tab.id
                            ? 'bg-[var(--red)] text-white'
                            : 'bg-white text-[var(--ink-soft)] hover:bg-[rgba(255,212,92,0.22)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="chart-panel mt-6 h-[22rem]">
                  {activeTab === 'revenue' && (
                    <div className="h-full" role="img" aria-label="Bar chart of revenue increasing from 2023 to 2025">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={REVENUE_DATA}>
                          <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                          <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}B`} />
                          <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${(v / 1000).toFixed(2)}B`, 'Revenue']} />
                          <Bar dataKey="revenue" fill={chartText.red} radius={[10, 10, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {activeTab === 'margins' && (
                    <div className="h-full" role="img" aria-label="Line chart comparing restaurant margin and net margin between 2024 and 2025">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={MARGIN_DATA}>
                          <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                          <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                          <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                          <Legend />
                          <Bar dataKey="restaurantMargin" name="Restaurant margin" fill={chartText.red} radius={[10, 10, 0, 0]} />
                          <Line type="monotone" dataKey="netMargin" name="Net margin" stroke={chartText.gold} strokeWidth={3} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {activeTab === 'earnings' && (
                    <div className="h-full" role="img" aria-label="Combined chart of net income and EPS for 2024 and 2025">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={EARNINGS_DATA}>
                          <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                          <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis yAxisId="left" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis yAxisId="right" orientation="right" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Legend />
                          <Bar yAxisId="left" dataKey="netIncome" name="Net income ($M)" fill={chartText.orange} radius={[10, 10, 0, 0]} />
                          <Line yAxisId="right" type="monotone" dataKey="eps" name="EPS" stroke={chartText.brown} strokeWidth={3} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {activeTab === 'pricing' && (
                    <div className="h-full" role="img" aria-label="Bar chart showing average food rating by price bucket">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={PRICE_PERCEPTION_DATA}>
                          <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                          <XAxis dataKey="bucket" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis domain={[0, 5]} tick={{ fill: chartText.tick, fontSize: 11 }} tickFormatter={(v) => `${v}/5`} />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(v: number, _name, entry) => [
                              `${v.toFixed(2)} / 5`,
                              `${entry?.payload?.reviews ?? 0} reviews`,
                            ]}
                          />
                          <Bar dataKey="foodRating" fill={chartText.gold} radius={[10, 10, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>

                <SourceLinks
                  items={[
                    {
                      href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                      label: 'Texas Roadhouse 2025 10-K',
                    },
                    {
                      href: '/sources/TXRH%20Financials%20excel.xlsx',
                      label: 'TXRH Financials Workbook',
                    },
                    {
                      href: '/sources/TXRH_Financial_Analysis.pptx',
                      label: 'TXRH Financial Analysis',
                    },
                    {
                      href: '/sources/TXRH%20Stock%20Analysis.xlsx',
                      label: 'TXRH Stock Analysis Workbook',
                    },
                    {
                      href: '/sources/Apify%20reviews.xlsx',
                      label: 'Apify Reviews Workbook',
                    },
                  ]}
                  prefix="Sources:"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="relative z-[1600]">
              <FunFactBadge
                title="Fresh rolls"
                fact="The rolls are baked fresh every five minutes."
                detail="That helps explain why bread shows up so often in guest comments and why a small table detail can become part of the brand memory."
                href="https://www.texasroadhouse.com/made-from-scratch"
                sourceLabel="Texas Roadhouse Made From Scratch"
                icon="hat"
                align="center"
              />
            </FadeIn>
          </div>

          <FadeIn delay={0.12}>
            <div className="ticket-card h-full">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Scale check</p>
                  <h3 className="mt-2 font-display text-3xl">More restaurants means more operating exposure</h3>
                </div>
                <span className="poster-label">10-K counts</span>
              </div>

              <div className="chart-panel mt-6 h-[22rem]">
                <div className="h-full" role="img" aria-label="Grouped bar chart comparing company-owned and franchised restaurants in 2024 and 2025">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SYSTEM_SCALE_DATA}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Legend />
                      <Bar dataKey="companyOwned" name="Company-owned" fill={chartText.red} radius={[10, 10, 0, 0]} />
                      <Bar dataKey="franchised" name="Franchised" fill={chartText.tan} radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { label: '2025 comparable sales', value: '+4.9%' },
                  { label: '2025 revenue change', value: '+9.4%' },
                  { label: '2025 net income change', value: '-6.5%' },
                  { label: '2025 employees', value: '101,000' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-white/74 px-4 py-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                    label: 'Texas Roadhouse 2025 10-K',
                  },
                  {
                    href: '/sources/TXRH%20Financials%20excel.xlsx',
                    label: 'TXRH Financials Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.13}>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.98fr_1.02fr]">
            <div className="ticket-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Market read</p>
                  <h3 className="mt-2 font-display text-3xl">The stock workbook shows confidence, but not complacency</h3>
                </div>
                <span className="poster-label">Investor lens</span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {STOCK_DASHBOARD.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-white/74 px-4 py-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4">
                {STOCK_SIGNALS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.25rem] bg-[rgba(255,248,233,0.82)] px-4 py-4"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                  </div>
                ))}
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/TXRH%20Stock%20Analysis.xlsx',
                    label: 'TXRH Stock Analysis Workbook',
                  },
                ]}
              />
            </div>

            <div className="grid content-start gap-6">
              <div className="paper-card p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Why it fits here</p>
                <h3 className="mt-2 font-display text-3xl">The market view supports the same story as the operating view</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                  This workbook does not replace the 10-K. It adds another angle: even with strong
                  long-run appreciation, the stock data still points to sensitivity around margins,
                  seasonality, and how much future growth investors are willing to price in.
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                  That makes the site&apos;s core argument stronger. The issue is not whether Texas
                  Roadhouse has momentum. It is whether the company can keep translating that momentum
                  into reliable guest experience and durable economics.
                </p>

                <div className="mt-5 rounded-[1.35rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Best use of this source</p>
                  <p className="mt-3 text-sm leading-7 text-[#f1dfca]">
                    It works best as supporting financial context, not as the main thesis by itself.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.135}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Balance sheet and cash flow</p>
                <h3 className="mt-2 font-display text-3xl">The financial analysis adds another layer of proof</h3>
              </div>
              <span className="poster-label">Workbook and deck</span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {FINANCIAL_WATCHPOINTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.3rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.78)] p-4"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                  <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.3rem] bg-[rgba(171,67,41,0.06)] px-4 py-4">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
                  Why this matters to the story
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                  The added financial sources reinforce the same theme already visible in the 10-K:
                  the company still generates sales and cash at scale, but it has less room to absorb
                  cost mistakes than the topline alone might suggest.
                </p>
              </div>
              <div className="rounded-[1.3rem] bg-white/82 px-4 py-4">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                  What they validate
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                  They help confirm margin compression, capital intensity, shareholder return choices,
                  and the importance of unit-level productivity as Texas Roadhouse keeps expanding.
                </p>
              </div>
            </div>

            <SourceLinks
              items={[
                {
                  href: '/sources/TXRH%20Financials%20excel.xlsx',
                  label: 'TXRH Financials Workbook',
                },
                {
                  href: '/sources/TXRH_Financial_Analysis.pptx',
                  label: 'TXRH Financial Analysis',
                },
              ]}
            />
          </div>
        </FadeIn>

        <div className="mt-6 grid gap-6">
          <FadeIn delay={0.06}>
            <div className="ticket-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Review scorecard</p>
                  <h3 className="mt-2 font-display text-3xl">The sampled markets are mostly positive, but not uniform</h3>
                </div>
                <span className="poster-label">Composite rating</span>
              </div>

              <div className="chart-panel mt-6 h-[18rem] lg:h-[20rem]">
                <div className="h-full" role="img" aria-label="Horizontal bar chart ranking sampled states by composite score">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sortedCities} layout="vertical" margin={{ left: 8 }}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" horizontal={false} />
                      <XAxis type="number" domain={[3.8, 4.6]} tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <YAxis type="category" dataKey="stateName" width={130} tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => v.toFixed(2)} />
                      <Bar dataKey="composite" name="Composite score" fill={chartText.red} radius={[0, 10, 10, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <SourceLinks
                items={[
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <HeatMapCard />
          </FadeIn>
        </div>

        <FadeIn delay={0.14}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Validation base</p>
                <h3 className="mt-2 font-display text-3xl">Each source checks a different part of the story</h3>
              </div>
              <span className="poster-label">Linked on-site</span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {VALIDATION_STACK.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.8)] p-4 no-underline hover:border-[rgba(191,61,40,0.22)] hover:bg-white"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                  <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.16}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Cross-check the evidence</p>
                <h3 className="mt-2 font-display text-3xl">Follow one issue across every source</h3>
              </div>
              <span className="poster-label">Interactive proof board</span>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ink-soft)]">
              The clearest way to test the story is to follow one pressure point at a time. Each view
              below pulls together the review workbook, survey, interviews, financial materials, and
              supporting decks around the same question.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {proofThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={activeProofTheme === theme.id}
                  onClick={() => setActiveProofTheme(theme.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                    activeProofTheme === theme.id
                      ? 'bg-[var(--ink)] text-[#fff6e9] shadow-[0_12px_30px_rgba(44,32,25,0.14)]'
                      : 'bg-[rgba(255,248,233,0.88)] text-[var(--brown)] hover:bg-white'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[0.96fr_1.04fr] xl:items-start">
              <div className="group relative overflow-hidden rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                <div className="pointer-events-none absolute inset-x-6 bottom-5 top-[58%] rounded-[1.6rem] border border-[rgba(255,212,92,0.1)] bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
                <p className="relative z-[1] text-xs uppercase tracking-[0.24em] text-[#ffd45c]">{selectedProofTheme.eyebrow}</p>
                <p className="relative z-[1] mt-3 font-display text-3xl leading-tight">{selectedProofTheme.title}</p>
                <p className="relative z-[1] mt-4 max-w-xl text-sm leading-7 text-[#f1dfca]">{selectedProofTheme.summary}</p>

                <div className="relative z-[1] mt-8 flex justify-end">
                  <motion.div
                    whileHover={{ rotate: [0, -6, 6, -4, 0], y: [0, -2, 0] }}
                    transition={{ duration: 0.55, ease: 'easeInOut' }}
                    className="opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <svg width="116" height="96" viewBox="0 0 116 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M27 18L30 26L39 26L32 31L35 39L27 34L19 39L22 31L15 26L24 26L27 18Z"
                        fill="none"
                        stroke="#F1DFCA"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.8"
                      />
                      <path
                        d="M88 16L91 24L100 24L93 29L96 37L88 32L80 37L83 29L76 24L85 24L88 16Z"
                        fill="none"
                        stroke="#F1DFCA"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.8"
                      />
                      <path
                        d="M58 10L66 32L89 32L71 46L78 69L58 56L38 69L45 46L27 32L50 32L58 10Z"
                        fill="none"
                        stroke="#FFD45C"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M58 17L64 33H81L68 43L73 58L58 48L43 58L48 43L35 33H52L58 17Z"
                        fill="#F1DFCA"
                        opacity="0.28"
                      />
                    </svg>
                  </motion.div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {selectedProofTheme.cards.map((card) => (
                  <div
                    key={card.headline}
                    className="rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.82)] p-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{card.label}</p>
                    <p className="mt-2 font-semibold uppercase tracking-[0.08em] text-[var(--ink)]">
                      {card.headline}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{card.body}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {card.sources.map((source) => (
                        <a
                          key={source.href}
                          href={source.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-[rgba(130,85,45,0.14)] bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--red)] no-underline hover:border-[rgba(191,61,40,0.2)] hover:text-[var(--ink)]"
                        >
                          {getSourceLabel(source.href, source.label)}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2 2xl:grid-cols-4">
          <FadeIn delay={0.04}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">What customers like most</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                Bread, speed, steak quality, and value still drive the strongest positive reactions in
                the review sample.
              </p>
              <div className="chart-panel mt-4 h-60">
                <div className="h-full" role="img" aria-label="Bar chart of top positive review themes">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={STRENGTHS_DATA}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: chartText.tick, fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={52} />
                      <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} mentions`} />
                      <Bar dataKey="mentions" fill={chartText.gold} radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Top operational misses</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                The biggest breakdowns are not random. Steak cook issues, order errors, and waits lead
                the negative themes.
              </p>
              <div className="chart-panel mt-4 h-60">
                <div className="h-full" role="img" aria-label="Bar chart of top negative review themes">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={PROBLEMS_DATA.slice(0, 5)}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: chartText.tick, fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={52} />
                      <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} mentions`} />
                      <Bar dataKey="mentions" fill={chartText.red} radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Apify%20reviews.xlsx',
                    label: 'Apify Reviews Workbook',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Survey scores</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                The customer survey still leans positive on value, but the scores are solid rather than
                overwhelmingly strong.
              </p>
              <div className="chart-panel mt-4 h-60">
                <div className="h-full" role="img" aria-label="Bar chart showing survey scores for bang for buck and overall satisfaction">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SURVEY_DATA.ratings} layout="vertical" margin={{ left: 12 }}>
                      <CartesianGrid stroke="rgba(130,85,45,0.14)" horizontal={false} />
                      <XAxis type="number" domain={[0, 5]} tick={{ fill: chartText.tick, fontSize: 11 }} />
                      <YAxis type="category" dataKey="category" width={130} tick={{ fill: chartText.tick, fontSize: 10 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v.toFixed(1)} / 5`} />
                      <Bar dataKey="score" fill={chartText.orange} radius={[0, 10, 10, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: 'Age 18-24', value: '84%' },
                  { label: 'First visit', value: '31%' },
                ].map((item) => (
                  <div key={item.label} className="rounded-[1.1rem] bg-white/70 px-4 py-3">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-2xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Customer%20Survey%20Analysis.pdf',
                    label: 'Customer Survey Analysis',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="ticket-card h-full">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Visit frequency</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                A large share of respondents were first-time or infrequent visitors, which makes early
                experience quality especially important.
              </p>
              <div className="chart-panel mt-4">
                <div className="h-full" role="img" aria-label="Pie chart showing visit frequency from the customer survey">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={SURVEY_DATA.visitFrequency}
                        dataKey="pct"
                        nameKey="label"
                        innerRadius={42}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {SURVEY_DATA.visitFrequency.map((entry, index) => (
                          <Cell
                            key={entry.label}
                            fill={['#bf3d28', '#df7a2f', '#f3b23c', '#cfac83'][index % 4]}
                          />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {SURVEY_DATA.visitFrequency.map((entry, index) => (
                  <div key={entry.label} className="flex items-center gap-2 rounded-[1rem] bg-white/70 px-3 py-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ background: ['#bf3d28', '#df7a2f', '#f3b23c', '#cfac83'][index % 4] }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] uppercase tracking-[0.14em] text-[var(--brown)]">
                        {entry.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[var(--ink)]">{entry.pct}%</p>
                    </div>
                  </div>
                ))}
              </div>
              <SourceLinks
                items={[
                  {
                    href: '/sources/Customer%20Survey%20Analysis.pdf',
                    label: 'Customer Survey Analysis',
                  },
                ]}
              />
            </div>
          </FadeIn>
        </div>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="grid content-start gap-6">
            <FadeIn delay={0.06}>
              <div className="ticket-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Survey and review detail</p>
                    <h3 className="mt-2 font-display text-3xl">Why people choose Texas Roadhouse and where waits break trust</h3>
                  </div>
                  <span className="poster-label">Primary research</span>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
                  <div className="chart-panel h-[21rem]">
                    <div className="h-full" role="img" aria-label="Horizontal bar chart of reasons guests choose Texas Roadhouse">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={SURVEY_DATA.whyChoose} layout="vertical" margin={{ left: 6, right: 14 }}>
                          <CartesianGrid stroke="rgba(130,85,45,0.14)" horizontal={false} />
                          <XAxis type="number" tick={{ fill: chartText.tick, fontSize: 11 }} />
                          <YAxis type="category" dataKey="reason" width={126} tick={{ fill: chartText.tick, fontSize: 10 }} />
                          <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} mentions`} />
                          <Bar dataKey="count" fill={chartText.gold} radius={[0, 10, 10, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="grid gap-5 content-start">
                    <div className="chart-panel h-[12rem]">
                      <div className="h-full" role="img" aria-label="Bar chart of wait-time buckets from review analysis">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={WAIT_TIME_DATA}>
                            <CartesianGrid stroke="rgba(130,85,45,0.14)" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: chartText.tick, fontSize: 10 }} interval={0} angle={-14} textAnchor="end" height={42} />
                            <YAxis tick={{ fill: chartText.tick, fontSize: 11 }} />
                            <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v} reviews`} />
                            <Bar dataKey="value" fill={chartText.red} radius={[8, 8, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { label: 'Bang for buck', value: '3.9 / 5' },
                        { label: 'Average satisfaction', value: '3.7 / 5' },
                        { label: 'Drinks overpriced', value: '19%' },
                        { label: 'First-time visitors', value: '31%' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-[1.15rem] border border-[rgba(130,85,45,0.12)] bg-white/78 px-4 py-4"
                        >
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                          <p className="mt-2 font-display text-2xl text-[var(--red)]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <SourceLinks
                  items={[
                    {
                      href: '/sources/Customer%20Survey%20Analysis.pdf',
                      label: 'Customer Survey Analysis',
                    },
                    {
                      href: '/sources/Apify%20reviews.xlsx',
                      label: 'Apify Reviews Workbook',
                    },
                  ]}
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.16}>
              <div className="ticket-card">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Review excerpts</p>
                    <h3 className="mt-2 font-display text-3xl">The comments sound the same themes out loud</h3>
                  </div>
                  <span className="poster-label">Guest language</span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {GUEST_QUOTES.map((quote) => (
                    <div
                      key={quote.quote}
                      className={`rounded-[1.45rem] border p-5 ${
                        quote.positive
                          ? 'border-[rgba(72,132,87,0.18)] bg-[rgba(72,132,87,0.08)]'
                          : 'border-[rgba(191,61,40,0.18)] bg-[rgba(191,61,40,0.07)]'
                      }`}
                    >
                      <p className="text-sm italic leading-7 text-[var(--ink)]">{quote.quote}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">{quote.state}</span>
                        <span
                          className={quote.positive ? 'text-[var(--gold)]' : 'text-[var(--red)]'}
                          aria-label={`${quote.stars} out of 5 stars`}
                        >
                          <span aria-hidden="true">
                            {'★'.repeat(quote.stars)}
                            {'☆'.repeat(5 - quote.stars)}
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <SourceLinks
                  items={[
                    {
                      href: '/sources/Apify%20reviews.xlsx',
                      label: 'Apify Reviews Workbook',
                    },
                  ]}
                />
              </div>
            </FadeIn>

            {managerInterview ? (
              <FadeIn delay={0.18}>
                <div className="ticket-card">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Manager interview</p>
                      <h3 className="mt-2 font-display text-3xl">How the operation explains the pressure behind the scenes</h3>
                    </div>
                    <span className="poster-label">1 manager interview</span>
                  </div>

                  <div className="mt-6">{renderInterviewCard(managerInterview)}</div>

                  <SourceLinks
                    items={[
                      {
                        href: '/sources/TR%20Manager%20Interview%20%E2%80%94%20Transcript%20%26%20Analysis.docx',
                        label: 'Texas Roadhouse Operations Manager Interview Transcript and Analysis',
                      },
                    ]}
                  />
                </div>
              </FadeIn>
            ) : null}
          </div>

          <div className="grid content-start gap-6">
            <FadeIn delay={0.12}>
              <div className="ticket-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Server interviews</p>
                    <h3 className="mt-2 font-display text-3xl">What servers say guests feel first</h3>
                  </div>
                  <span className="poster-label">3 interviews</span>
                </div>

                <div className="mt-6 grid gap-4 xl:grid-cols-2">
                  {serverInterviews.map((item, index) => {
                    const isLastOddCard =
                      serverInterviews.length % 2 === 1 && index === serverInterviews.length - 1

                    return renderInterviewCard(
                      item,
                      isLastOddCard
                        ? 'xl:col-span-2 xl:mx-auto xl:w-full xl:max-w-[42rem]'
                        : '',
                    )
                  })}
                </div>

                <div className="mt-5 rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Why this matters</p>
                  <p className="mt-3 text-sm leading-7 text-[#f1dfca]">
                    The interviews do not contradict the data. They reinforce it by naming the same issues
                    the review analysis surfaced.
                  </p>
                </div>

                <SourceLinks
                  items={[
                    {
                      href: '/sources/Interview%20Question%20TXRH.pdf',
                      label: 'Interview Question TXRH',
                    },
                    {
                      href: '/sources/TR%20Manager%20Interview%20%E2%80%94%20Transcript%20%26%20Analysis.docx',
                      label: 'TR Manager Interview',
                    },
                  ]}
                />
              </div>
            </FadeIn>

            {managerInterview ? (
              <FadeIn delay={0.18}>
                <div className="ticket-card">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Video moment</p>
                      <h3 className="mt-2 font-display text-3xl">Texas Roadhouse in motion</h3>
                    </div>
                    <span className="poster-label">YouTube</span>
                  </div>

                  <div className="group overflow-hidden rounded-[1.45rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.58)] p-3 shadow-[0_18px_40px_rgba(85,51,24,0.08)] transition duration-300 hover:shadow-[0_22px_46px_rgba(85,51,24,0.12)]">
                    <div className="relative aspect-video overflow-hidden rounded-[1.2rem] border border-[rgba(130,85,45,0.1)] bg-white/80">
                      <iframe
                        className="h-full w-full"
                        src="https://www.youtube.com/embed/wskE4Typ9xs?rel=0"
                        title="Texas Roadhouse YouTube video"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ) : null}
          </div>
        </div>

        <FadeIn delay={0.18} className="relative z-[1600]">
          <div className="mt-6 flex justify-center">
            <FunFactBadge
              title="Hand-cut steaks"
              fact="Texas Roadhouse says its steaks are hand-cut in house and always fresh, never frozen."
              detail="That is why steak quality carries so much weight in the evidence. It is one of the clearest parts of the promise guests think they are buying."
              href="https://nomnom-prod.texasroadhouse.com/about-us"
              sourceLabel="Texas Roadhouse Our Story"
              icon="steak"
              align="center"
              placement="top"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
            <div className="mt-6 ink-card p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">What the evidence points to</p>
              <p className="mt-4 max-w-4xl font-display text-3xl leading-tight text-white">
                The pattern is not a brand awareness problem or a demand problem. It is an execution
                problem concentrated in a few guest-visible moments.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#f1dfca]">
              The 10-K shows a business that is still growing. The survey still gives Texas Roadhouse
              credit for value. The review workbook still shows strong ratings in most of the sampled
              states. Even the stock workbook reflects a company with real long-run momentum.
            </p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#f1dfca]">
                What keeps interrupting that story is not lack of demand. It is the same set of
                operational misses showing up across different sources: steak temperatures, order
                accuracy, quoted waits, and the pressure that comes with keeping a mostly
                company-operated system consistent as it grows.
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {[
                  '10-K: growth stayed intact while margins tightened',
                  'Survey: value scores held up, but not without limits',
                  'Reviews: the same complaint categories repeated across states',
                  'Interviews and decks: the store story matched the broader operating story',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.15rem] border border-[rgba(255,212,92,0.12)] bg-[rgba(255,255,255,0.06)] px-4 py-4 text-sm leading-7 text-[#f1dfca]"
                  >
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#f1dfca]">
              That is why the last section stays focused. The strongest recommendations are the ones
              that respond directly to the evidence already on the page.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
