'use client'

import { useEffect, useState } from 'react'

const SECTIONS = ['company', 'problem', 'evidence', 'solution']

export default function Nav() {
  const [active, setActive] = useState('company')
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (SECTIONS.includes(hash)) {
        setActive(hash)
      }
    }

    const handleScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)

      for (const id of SECTIONS) {
        const node = document.getElementById(id)
        if (!node) continue

        const rect = node.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom > 120) {
          setActive(id)
          break
        }
      }
    }

    syncFromHash()
    handleScroll()
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const links = [
    { href: '#company', label: 'Why the Parking Lot Fills', id: 'company' },
    { href: '#problem', label: 'A Look Inside the Kitchen', id: 'problem' },
    { href: '#evidence', label: 'Taking a Look at the Receipts', id: 'evidence' },
    { href: '#solution', label: 'Making the Wait Worth It', id: 'solution' },
  ]

  const handleNavClick = (id: string) => {
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[1001] h-1 bg-[var(--red)] transition-all duration-150"
        style={{ width: `${progress}%` }}
      />

      <nav aria-label="Primary" className="fixed inset-x-0 top-0 z-[1000] px-4 pt-4 md:px-8">
        <div className="mx-auto max-w-[92rem] rounded-[1.8rem] border border-[rgba(130,85,45,0.18)] bg-[rgba(255,250,244,0.9)] px-4 py-3 shadow-[0_12px_36px_rgba(85,51,24,0.12)] backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-3 text-[var(--ink)] no-underline">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(130,85,45,0.16)] bg-[linear-gradient(180deg,rgba(230,188,98,0.18),rgba(171,67,41,0.12))] shadow-[0_10px_24px_rgba(85,51,24,0.08)]">
                <svg viewBox="0 0 100 100" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M50 16 L58 39 L82 39 L62 53 L70 77 L50 63 L30 77 L38 53 L18 39 L42 39 Z"
                    fill="var(--red)"
                    stroke="var(--red)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="leading-none">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--brown)]">Strategic Analysis</p>
                <p className="font-display text-xl">Texas Roadhouse</p>
              </div>
            </a>

            <button
              type="button"
              className="inline-flex items-center rounded-full border border-[rgba(130,85,45,0.16)] px-4 py-2 text-sm font-semibold text-[var(--ink)] lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Menu
            </button>

            <ul className="hidden items-center gap-2 lg:flex">
              {links.map(({ href, label, id }) => (
                <li key={id}>
                  <a
                    href={href}
                    onClick={() => handleNavClick(id)}
                    aria-current={active === id ? 'page' : undefined}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      active === id
                        ? 'bg-[rgba(255,212,92,0.28)] text-[var(--ink)]'
                        : 'text-[var(--ink-soft)] hover:bg-white/60 hover:text-[var(--ink)]'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {menuOpen ? (
            <div id="mobile-nav" className="mt-4 grid gap-2 border-t border-[rgba(130,85,45,0.12)] pt-4 lg:hidden">
              {links.map(({ href, label, id }) => (
                <a
                  key={id}
                  href={href}
                  onClick={() => handleNavClick(id)}
                  aria-current={active === id ? 'page' : undefined}
                  className={`rounded-[1rem] px-4 py-3 text-sm transition ${
                    active === id
                      ? 'bg-[rgba(255,212,92,0.28)] text-[var(--ink)]'
                      : 'bg-white/65 text-[var(--ink-soft)] hover:bg-white hover:text-[var(--ink)]'
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </nav>
    </>
  )
}
