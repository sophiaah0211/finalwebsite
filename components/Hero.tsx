'use client'

import { motion } from 'framer-motion'
import SourceLinks from '@/components/SourceLinks'
import { BUSINESS_MODEL, COMPANY_SNAPSHOT } from '@/lib/data'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 md:px-8 md:pb-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-6rem] top-16 h-56 w-56 rounded-full bg-[rgba(255,212,92,0.38)] blur-3xl" />
        <div className="absolute right-[-5rem] top-32 h-72 w-72 rounded-full bg-[rgba(191,61,40,0.12)] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-[rgba(223,122,47,0.16)] blur-3xl" />
      </div>

      <div className="section-shell relative">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="paper-card overflow-hidden p-6 md:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">Texas Roadhouse, Inc.</span>
            </div>

            <div className="mt-7">
              <p className="text-xs uppercase tracking-[0.34em] text-[var(--brown)]">Where the story starts</p>
              <h1 className="section-title mt-4">
                From one Indiana restaurant
                <span className="block text-[var(--red)]">to a national steakhouse chain</span>
              </h1>
              <p className="section-copy mt-6">
                Texas Roadhouse is a casual dining restaurant company founded by late founder W.
                Kent Taylor. By the end of 2025, it operated across most of the United States and
                abroad, with a business built around a high-energy dine-in experience, broad scale,
                and a value-oriented steakhouse position.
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

            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {COMPANY_SNAPSHOT.map(({ value, label, detail }) => (
                <div
                  key={label}
                  className="rounded-[1.4rem] border border-[rgba(130,85,45,0.15)] bg-white/75 px-4 py-4"
                >
                  <p className="font-display text-3xl text-[var(--red)]">{value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[var(--ink-soft)]">
                    {label}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[var(--ink-soft)]">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sun-card self-start p-6 md:p-8">
            <div className="rounded-[1.5rem] border border-[rgba(130,85,45,0.16)] bg-[rgba(255,255,255,0.62)] p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">Why it caught on</p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">
                The company operates predominantly in casual dining and relies on scale, brand
                recognition, and a consistent dine-in experience to compete.
              </p>
            </div>

            <div className="mt-5 grid gap-4">
              {BUSINESS_MODEL.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.35rem] border border-[rgba(130,85,45,0.14)] bg-white/70 px-4 py-4"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--red)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[1.45rem] bg-[var(--ink)] px-5 py-5 text-[#fff6e9]">
              <p className="text-xs uppercase tracking-[0.24em] text-[#ffd45c]">Why this context matters</p>
              <p className="mt-3 text-sm leading-7 text-[#f3e2cf]">
                The strategic analysis makes more sense once the company is understood first: Texas
                Roadhouse is not a niche concept, but a large operating system with a very visible
                consumer brand.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
