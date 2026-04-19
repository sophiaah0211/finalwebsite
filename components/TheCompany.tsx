'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import RollsAccent from '@/components/RollsAccent'
import SourceLinks from '@/components/SourceLinks'
import { LEADERSHIP, PILLARS, TIMELINE } from '@/lib/data'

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

export default function TheCompany() {
  return (
    <section id="company" className="scroll-mt-24 pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="section-shell">
        <RollsAccent />

        <FadeIn>
          <span className="eyebrow mt-4">Why the Parking Lot Fills</span>
          <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h2 className="section-title">
                Company history first.
                <span className="block text-[var(--red)]">Then the strategic pressure.</span>
              </h2>
              <p className="section-copy mt-6">
                Before diagnosing the company, it helps to understand what it became. Texas
                Roadhouse grew from a single restaurant into a large restaurant system with a mostly
                company-operated structure and a footprint that spans nearly the entire United States.
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">
                That matters strategically because the company&apos;s advantages are already visible:
                a recognizable in-store experience, strong value positioning, and operating control
                across most of the system. The tradeoff is that those same strengths are harder to
                protect as the platform gets bigger.
              </p>
              <SourceLinks
                className="mt-5"
                items={[
                  {
                    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                    label: 'Texas Roadhouse 2025 10-K',
                  },
                ]}
              />
            </div>

            <div className="paper-card p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Operating context</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Texas Roadhouse restaurants', value: '648' },
                  { label: 'States', value: '49' },
                  { label: 'U.S. territory', value: '1' },
                  { label: 'Foreign countries', value: '10' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.25rem] border border-[rgba(130,85,45,0.12)] bg-white/78 px-4 py-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">{item.label}</p>
                    <p className="mt-2 font-display text-3xl text-[var(--red)]">{item.value}</p>
                  </div>
                ))}
              </div>
              <p className="source-note mt-4">Texas Roadhouse brand footprint as of December 30, 2025.</p>

              <div className="mt-5 rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.72)] p-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">Leadership</p>
                <div className="mt-3 grid gap-3">
                  {LEADERSHIP.map((item) => (
                    <div key={item.title}>
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {item.title}: {item.name}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[var(--ink-soft)]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn delay={0.08}>
            <div className="paper-card p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Timeline</p>
                  <h3 className="mt-2 font-display text-3xl">How Texas Roadhouse scaled</h3>
                </div>
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffd45c,#bf3d28)]"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 100 100" className="h-8 w-8" aria-hidden="true">
                    <circle
                      cx="50"
                      cy="54"
                      r="24"
                      fill="none"
                      stroke="rgba(255,255,255,0.94)"
                      strokeWidth="8"
                    />
                    <path
                      d="M50 21V28"
                      stroke="rgba(255,255,255,0.94)"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 54V42"
                      stroke="rgba(255,255,255,0.94)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 54L61 61"
                      stroke="rgba(255,255,255,0.94)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-8 space-y-5">
                {TIMELINE.map((item) => (
                  <div
                    key={`${item.year}-${item.title}`}
                    className="grid gap-3 border-b border-[rgba(130,85,45,0.08)] pb-5 last:border-b-0 last:pb-0 md:grid-cols-[90px_1fr]"
                  >
                    <div className="font-display text-2xl text-[var(--red)]">{item.year}</div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <SourceLinks
                className="mt-6"
                items={[
                  {
                    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                    label: 'Texas Roadhouse 2025 10-K',
                  },
                  {
                    href: '/sources/Texas_Roadhouse_Presentation.pptx',
                    label: 'Texas Roadhouse Company Overview Deck',
                  },
                ]}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.14}>
            <div className="sun-card self-start p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">What keeps people coming back</p>
              <div className="mt-5 grid gap-4">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-[1.3rem] border border-[rgba(130,85,45,0.12)] bg-white/72 px-4 py-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,212,92,0.22)] text-lg text-[var(--red)]">
                        <span className="h-3.5 w-3.5 rounded-full bg-[var(--red)]" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                          {pillar.title}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{pillar.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-white/78 p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">Brand footprint</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: 'Wide U.S. reach',
                      body: 'Texas Roadhouse reported restaurants in 49 states and one U.S. territory by the end of 2025.',
                    },
                    {
                      title: 'International presence',
                      body: 'The brand also reported restaurants in 10 foreign countries, showing that the concept now travels well beyond its Indiana roots.',
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-[1rem] bg-[rgba(255,248,233,0.72)] px-4 py-3">
                      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <div className="rounded-[1.35rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.72)] p-5 md:p-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">Source base</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                    The company section is grounded in the 2025 10-K and the customer survey, so
                    the early story stays tied to footprint, leadership, and what guests actually
                    notice about the brand.
                  </p>
                  <SourceLinks
                    className="mt-4"
                    items={[
                      {
                        href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
                        label: 'Texas Roadhouse 2025 10-K',
                      },
                      {
                        href: '/sources/Customer%20Survey%20Analysis.pdf',
                        label: 'Customer Survey Analysis',
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.18}>
          <div className="mt-6 rounded-[1.45rem] bg-[rgba(255,212,92,0.16)] px-5 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown)]">What this sets up next</p>
            <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
              Full parking lots explain why the brand matters. The next question is what happens once
              guests walk through the door and the operating system has to deliver on that demand.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
