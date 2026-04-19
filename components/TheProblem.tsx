'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import RollsAccent from '@/components/RollsAccent'
import SourceLinks from '@/components/SourceLinks'
import { INDUSTRY_SIGNALS, PROBLEM_CONTEXT, PROBLEM_LANES, STRATEGIC_PRESSURES } from '@/lib/data'

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 34, scale: 0.975, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.82, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const toneClass = {
  red: 'bg-[rgba(191,61,40,0.08)] border-[rgba(191,61,40,0.16)] text-[var(--red)]',
  gold: 'bg-[rgba(255,212,92,0.18)] border-[rgba(223,122,47,0.18)] text-[var(--orange)]',
}

export default function TheProblem() {
  return (
    <section id="problem" className="scroll-mt-24 pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="section-shell">
        <RollsAccent />

        <FadeIn>
          <span className="eyebrow mt-4">A Look Inside the Kitchen</span>
          <div className="mt-5">
            <h2 className="section-title">
              The strategic problem is not demand.
              <span className="block text-[var(--red)]">It is consistency at scale.</span>
            </h2>
            <p className="section-copy mt-6">
              The materials point to the same conclusion from different angles. Texas Roadhouse is
              still growing, but guest-visible execution misses are clustering in places that matter
              most to the brand promise: steak accuracy, service consistency, and wait management.
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
              Read from the outside in, the pressure is clear: diners have options, labor and sites
              are competitive, costs do not stand still, and guest value perception is easy to lose.
              Read from the inside out, the question becomes whether Texas Roadhouse&apos;s operating
              model is disciplined enough to keep those pressures from showing up on the plate and
              at the host stand.
            </p>
            <SourceLinks
              className="mt-5"
              items={[
                {
                  href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                  label: 'Texas Roadhouse 2025 10-K',
                },
                {
                  href: '/sources/Interview%20Question%20TXRH.pdf',
                  label: 'Interview Question TXRH',
                },
                {
                  href: '/sources/Apify%20reviews.xlsx',
                  label: 'Apify Reviews Workbook',
                },
                {
                  href: '/sources/Customer%20Survey%20Analysis.pdf',
                  label: 'Customer Survey Analysis',
                },
              ]}
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.03}>
          <div className="mt-6">
            <div className="ink-card w-full p-6 md:p-7">
              <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Strategic problem in one sentence</p>
              <p className="mt-4 max-w-[74rem] font-display text-3xl leading-tight text-white md:text-[3.5rem]">
                How does Texas Roadhouse keep its value reputation credible while growth makes
                operating inconsistency more visible?
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STRATEGIC_PRESSURES.map((force, index) => (
            <FadeIn key={force.label} delay={index * 0.05}>
              <div
                className={`rounded-[1.45rem] border p-5 ${
                  toneClass[force.tone as keyof typeof toneClass]
                }`}
              >
                <p className="text-[10px] uppercase tracking-[0.24em]">{force.label}</p>
                <p className="mt-3 font-display text-4xl">{force.value}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{force.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {INDUSTRY_SIGNALS.map((item, index) => (
            <FadeIn key={item.label} delay={0.04 + index * 0.04}>
              <div className="rounded-[1.35rem] border border-[rgba(130,85,45,0.14)] bg-white/76 p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--brown)]">{item.label}</p>
                <p className="mt-2 font-display text-4xl text-[var(--red)]">{item.value}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
          <FadeIn delay={0.08}>
            <div className="grid content-start gap-6">
              <div className="paper-card p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Triangulated pressure points</p>
                    <h3 className="mt-2 font-display text-3xl">What keeps showing up across the sources</h3>
                  </div>
                  <span className="poster-label">Source-backed only</span>
                </div>

                <div className="mt-6 grid gap-4">
                  {PROBLEM_LANES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[1.35rem] border border-[rgba(130,85,45,0.14)] bg-white/78 p-4"
                    >
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">
                        {item.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.evidence}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-[1.35rem] bg-[rgba(255,212,92,0.18)] px-5 py-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">Why it matters</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                    None of these issues are minor for Texas Roadhouse. They all sit directly inside the
                    value promise that guests mention most often.
                  </p>
                </div>
              </div>

              <div className="paper-card overflow-hidden p-4" aria-hidden="true">
                <svg viewBox="0 0 320 176" className="h-auto w-full">
                  <defs>
                    <linearGradient id="problem-gap-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fffaf2" />
                      <stop offset="100%" stopColor="#f5e8d2" />
                    </linearGradient>
                    <linearGradient id="problem-gap-shell" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ae7347" />
                      <stop offset="100%" stopColor="#8c5a38" />
                    </linearGradient>
                    <linearGradient id="problem-gap-panel" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,248,233,0.22)" />
                      <stop offset="100%" stopColor="rgba(255,248,233,0.13)" />
                    </linearGradient>
                    <filter id="problem-gap-shadow" x="-20%" y="-20%" width="140%" height="160%">
                      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="rgba(85,51,24,0.14)" />
                    </filter>
                  </defs>

                  <rect x="0" y="0" width="320" height="176" rx="24" fill="url(#problem-gap-bg)" />
                  <rect x="34" y="34" width="252" height="104" rx="18" fill="url(#problem-gap-shell)" filter="url(#problem-gap-shadow)" />
                  <rect x="49" y="48" width="106" height="76" rx="13" fill="url(#problem-gap-panel)" />
                  <rect x="165" y="48" width="106" height="76" rx="13" fill="url(#problem-gap-panel)" />
                  <line x1="160" y1="54" x2="160" y2="120" stroke="rgba(255,248,233,0.18)" strokeWidth="1.8" />

                  <text
                    x="102"
                    y="66"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#ffd45c"
                    style={{ letterSpacing: '0.18em' }}
                  >
                    GRILL
                  </text>
                  <text
                    x="102"
                    y="101"
                    textAnchor="middle"
                    fontSize="36"
                    fontWeight="700"
                    fill="#fff7eb"
                  >
                    52
                  </text>
                  <text
                    x="102"
                    y="118"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fill="#f7ead7"
                    style={{ letterSpacing: '0.18em' }}
                  >
                    STEAK COOK ISSUES
                  </text>

                  <text
                    x="217"
                    y="66"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#ffd45c"
                    style={{ letterSpacing: '0.18em' }}
                  >
                    HOST STAND
                  </text>
                  <text
                    x="217"
                    y="101"
                    textAnchor="middle"
                    fontSize="36"
                    fontWeight="700"
                    fill="#fff7eb"
                  >
                    32
                  </text>
                  <text
                    x="217"
                    y="118"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fill="#f7ead7"
                    style={{ letterSpacing: '0.18em' }}
                  >
                    WAIT COMPLAINTS
                  </text>

                  {[
                    { x: 118, y: 151, size: 8, color: 'rgba(240,215,170,0.72)' },
                    { x: 136, y: 145, size: 11, color: '#ffd45c' },
                    { x: 154, y: 151, size: 8, color: 'rgba(240,215,170,0.72)' },
                  ].map((star) => (
                    <path
                      key={`${star.x}-${star.y}`}
                      d={`M ${star.x} ${star.y - star.size}
                          L ${star.x + star.size * 0.28} ${star.y - star.size * 0.28}
                          L ${star.x + star.size} ${star.y - star.size * 0.2}
                          L ${star.x + star.size * 0.42} ${star.y + star.size * 0.14}
                          L ${star.x + star.size * 0.56} ${star.y + star.size}
                          L ${star.x} ${star.y + star.size * 0.42}
                          L ${star.x - star.size * 0.56} ${star.y + star.size}
                          L ${star.x - star.size * 0.42} ${star.y + star.size * 0.14}
                          L ${star.x - star.size} ${star.y - star.size * 0.2}
                          L ${star.x - star.size * 0.28} ${star.y - star.size * 0.28} Z`}
                      fill={star.color}
                      opacity="0.92"
                    />
                  ))}
                </svg>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.14}>
            <div className="sun-card self-start p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Industry and internal context</p>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                This is where the outside conditions meet the inside capabilities. The issue is not one
                isolated complaint category; it is how market pressure and store execution collide.
              </p>
              <div className="mt-5 grid gap-4">
                {PROBLEM_CONTEXT.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.3rem] border border-[rgba(130,85,45,0.12)] bg-white/72 px-4 py-4"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.45rem] bg-[rgba(191,61,40,0.08)] px-5 py-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--red)]">Bottom line</p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                  Taken together, the industry setting, the financial trend, and the store-level
                  evidence all point to the same issue: Texas Roadhouse is trying to protect a value
                  reputation that depends on getting the basics right every night.
                </p>
              </div>

              <SourceLinks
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
                    href: '/sources/Texas_Roadhouse_External_Analysis.pptx',
                    label: 'Texas Roadhouse External Analysis',
                  },
                ]}
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.18}>
          <div className="mt-6 rounded-[1.45rem] bg-[rgba(191,61,40,0.07)] px-5 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">What this sets up next</p>
            <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
              Once the weak spots are clear, the next step is to see whether the numbers, reviews,
              and interviews all point in the same direction.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
