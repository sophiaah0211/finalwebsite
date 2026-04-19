'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import RollsAccent from '@/components/RollsAccent'
import SourceLinks from '@/components/SourceLinks'
import { PROJECTED_OUTCOMES, RECOMMENDATIONS } from '@/lib/data'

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

const roadmap = [
  {
    phase: '0-90 days',
    title: 'Fix the biggest service breakdowns first',
    body: 'Focus first on steak temperature mistakes, quoted wait accuracy, and the problems guests notice right away.',
  },
  {
    phase: '3-6 months',
    title: 'Test a few targeted value offers',
    body: 'Try limited bundle tests and add-ons in busy stores instead of broad pricing changes across the system.',
  },
  {
    phase: '6-12 months',
    title: 'Make the fixes part of store routines',
    body: 'Turn complaint tracking, coaching, and follow-up into a regular process so improvements hold as the company grows.',
  },
]

function RecommendationMark({ index }: { index: number }) {
  const starFills = ['#fff6e9', '#ffe4bc', '#fff1cf', '#fff6e9']

  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffd45c,#bf3d28)] shadow-[0_12px_24px_rgba(85,51,24,0.16)]">
      <svg viewBox="0 0 100 100" className="h-8 w-8 drop-shadow-[0_2px_6px_rgba(85,51,24,0.16)]" aria-hidden="true">
        <path
          d="M50 9 L60 34 L87 37 L66 54 L72 81 L50 66 L28 81 L34 54 L13 37 L40 34 Z"
          fill={starFills[index]}
          stroke="rgba(171,67,41,0.26)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function EndingMoment() {
  const ref = useRef<HTMLDivElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const [audioState, setAudioState] = useState<'idle' | 'playing' | 'ready'>('idle')
  const [attemptedAutoPlay, setAttemptedAutoPlay] = useState(false)

  useEffect(() => {
    if (!inView || attemptedAutoPlay) {
      return
    }

    setAttemptedAutoPlay(true)

    const audio = audioRef.current
    if (!audio) {
      return
    }

    void audio
      .play()
      .then(() => {
        setAudioState('playing')
      })
      .catch(() => {
        setAudioState('ready')
      })
  }, [attemptedAutoPlay, inView])

  const handleToggle = async () => {
    const audio = audioRef.current
    if (!audio) {
      return
    }

    if (audio.paused) {
      try {
        await audio.play()
        setAudioState('playing')
      } catch {
        setAudioState('ready')
      }
      return
    }

    audio.pause()
    setAudioState('ready')
  }

  return (
    <div ref={ref} className="ending-card mt-8 overflow-hidden rounded-[1.9rem]">
      <div className="ending-card-grid">
        <div className="p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Closing moment</p>
          <h3 className="mt-3 font-display text-4xl leading-[0.95] text-white md:text-5xl">
            If the fixes hold, the night ends the way guests hoped it would.
          </h3>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#f1dfca]">
            This is the payoff behind the recommendations: fewer steaks sent back, clearer wait
            expectations, stronger value trust, and a dining room that still feels lively for the
            right reasons.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="ending-audio-button"
              onClick={() => void handleToggle()}
              aria-pressed={audioState === 'playing'}
            >
              {audioState === 'playing' ? 'Pause ending soundtrack' : 'Play ending soundtrack'}
            </button>
            <span className={`voice-pill ${audioState === 'playing' ? 'is-playing' : ''}`}>
              {audioState === 'playing' ? 'Playing' : 'Ready'}
            </span>
          </div>

        </div>

        <div className="ending-scene" aria-hidden="true">
          <div className="ending-beams">
            <span />
            <span />
            <span />
          </div>
          <div className="ending-stars">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="ending-neon-frame" />
          <div className="ending-neon">
            <span>Texas</span>
            <span>Roadhouse</span>
          </div>
          <div className="ending-rolls">
            <span className="ending-roll ending-roll-one" />
            <span className="ending-roll ending-roll-two" />
            <span className="ending-roll ending-roll-three" />
            <span className="ending-butter" />
            <span className="ending-rolls-shadow" />
          </div>
          <div className="ending-saddle">
            <span className="ending-saddle-seat" />
            <span className="ending-saddle-horn" />
            <span className="ending-saddle-strap" />
            <span className="ending-saddle-stirrup" />
            <span className="ending-saddle-shadow" />
          </div>
          <div className="ending-floor" />
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setAudioState('playing')}
        onPause={() => setAudioState((current) => (current === 'playing' ? 'ready' : current))}
        onEnded={() => setAudioState('ready')}
        className="hidden"
      >
        <source src="/interviews/ending-soundtrack.m4a" type="audio/mp4" />
      </audio>
    </div>
  )
}

export default function TheSolution() {
  return (
    <section id="solution" className="scroll-mt-24 pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="section-shell">
        <RollsAccent />

        <FadeIn>
          <span className="eyebrow mt-4">Making the Wait Worth It</span>
          <div className="mt-5">
            <h2 className="section-title">
              Protect the value promise
              <span className="block text-[var(--red)]">by fixing the experience where it breaks</span>
            </h2>
            <p className="section-copy mt-6">
              The recommendation is not to reinvent Texas Roadhouse. It is to tighten the operating
              system around the exact moments that weaken guest trust in the current evidence set.
            </p>
            <SourceLinks
              className="mt-5"
              prefix="Built from:"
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
                  href: '/sources/Apify%20reviews.xlsx',
                  label: 'Apify Reviews Workbook',
                },
                {
                  href: '/sources/Interview%20Question%20TXRH.pdf',
                  label: 'Interview Question TXRH',
                },
              ]}
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.03}>
          <div className="mt-6">
            <div className="ink-card w-full p-6 md:p-7">
              <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Strategic recommendation</p>
              <p className="mt-4 max-w-[78rem] font-display text-3xl leading-tight text-white md:text-[3.5rem]">
                Keep the brand recognizable in front of house while making execution more disciplined
                behind the scenes.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-5 xl:grid-cols-2">
          {RECOMMENDATIONS.map((item, index) => (
            <FadeIn key={item.num} delay={index * 0.05}>
              <div className="paper-card h-full p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <RecommendationMark index={index} />
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="poster-label">{item.num}</span>
                      <p className="font-display text-3xl text-[var(--ink)]">{item.title}</p>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.support.map((source) => (
                        <span
                          key={source}
                          className="rounded-full bg-[rgba(255,212,92,0.2)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {item.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="rounded-[1.2rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.86)] px-4 py-3 text-sm leading-7 text-[var(--ink-soft)]"
                    >
                      {bullet}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
          <FadeIn delay={0.08}>
            <div className="sun-card h-full p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Implementation roadmap</p>
              <div className="mt-6 space-y-5">
                {roadmap.map((item, index) => (
                  <div key={item.phase} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(130,85,45,0.14)] bg-white/80 text-sm font-semibold text-[var(--red)]">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">{item.phase}</p>
                      <p className="mt-1 font-display text-2xl text-[var(--ink)]">{item.title}</p>
                      <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.14}>
            <div className="paper-card h-full p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">Risks to watch</p>
              <div className="mt-5 grid gap-4">
                {[
                  {
                    title: 'Price trust can erode quickly',
                    body: 'If bundle tests feel like hidden price increases, the company could weaken a value position the survey still shows as important.',
                  },
                  {
                    title: 'Training fixes need store-level follow-through',
                    body: 'A recommendation about consistency only works if restaurant teams can actually execute it during peak periods.',
                  },
                  {
                    title: 'Growth can outpace quality control',
                    body: 'New units help revenue, but they also increase the number of places where guest-visible inconsistency can happen.',
                  },
                ].map((risk) => (
                  <div key={risk.title} className="rounded-[1.3rem] bg-[rgba(191,61,40,0.06)] px-4 py-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--red)]">{risk.title}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{risk.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
                <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Bottom line</p>
                <p className="mt-3 text-sm leading-7 text-[#f1dfca]">
                  The strongest version of this strategy is disciplined rather than flashy. The best
                  recommendations here are the ones the evidence can already support.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.18}>
          <div className="mt-6 paper-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--brown)]">If this works</p>
                <h3 className="mt-2 font-display text-3xl">What this should change for Texas Roadhouse</h3>
              </div>
              <span className="poster-label">Projected outcome</span>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ink-soft)]">
              This is the expected result if the recommendations are carried out well and store teams
              follow through consistently. It is a projection from the evidence on the page, not a
              guaranteed forecast.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {PROJECTED_OUTCOMES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.3rem] border border-[rgba(130,85,45,0.12)] bg-[rgba(255,248,233,0.8)] p-4"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[1.35rem] bg-[rgba(191,61,40,0.06)] px-5 py-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--red)]">What success looks like</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                The goal is not a new identity. It is a tighter version of the same Texas Roadhouse
                guests already like: reliable steaks, clearer waits, stronger value trust, and fewer
                avoidable breakdowns as the company keeps growing.
              </p>
            </div>

            <SourceLinks
              className="mt-5"
              prefix="Projection built from:"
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
                  href: '/sources/Apify%20reviews.xlsx',
                  label: 'Apify Reviews Workbook',
                },
                {
                  href: '/sources/Interview%20Question%20TXRH.pdf',
                  label: 'Interview Question TXRH',
                },
              ]}
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.22}>
          <EndingMoment />
        </FadeIn>
      </div>
    </section>
  )
}
