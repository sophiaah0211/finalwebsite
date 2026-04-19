'use client'

import { useState } from 'react'
import { getSourceLabel } from '@/lib/sources'

type FunFactBadgeProps = {
  title: string
  fact: string
  detail: string
  href: string
  sourceLabel: string
  icon: 'hat' | 'saddle' | 'steak'
  align?: 'left' | 'center' | 'right'
  placement?: 'top' | 'bottom'
}

export default function FunFactBadge({
  title,
  fact,
  detail,
  href,
  sourceLabel,
  icon,
  align = 'left',
  placement = 'bottom',
}: FunFactBadgeProps) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`funfact-wrap ${open ? 'is-open' : ''} ${placement === 'top' ? 'is-top' : 'is-bottom'} ${
        align === 'right' ? 'justify-end' : align === 'center' ? 'justify-center' : 'justify-start'
      }`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className={`funfact-anchor ${open ? 'is-open' : ''}`}>
        <button
          type="button"
          className="funfact-trigger"
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-label={`Show Texas Roadhouse fun fact: ${title}`}
        >
          <span
            className={`funfact-icon ${
              icon === 'hat' ? 'is-hat' : icon === 'steak' ? 'is-steak' : 'is-saddle'
            }`}
            aria-hidden="true"
          >
            <span className="funfact-icon-shape" />
          </span>
          <span className="funfact-trigger-copy">
            <span className="funfact-trigger-label">Hover for a Roadhouse fact</span>
            <span className="funfact-trigger-title">{title}</span>
          </span>
        </button>

        <div className={`funfact-popover ${open ? 'is-open' : ''}`}>
          <p className="funfact-popover-label">Texas Roadhouse fun fact</p>
          <p className="funfact-popover-title">{fact}</p>
          <p className="funfact-popover-body">{detail}</p>
          <a href={href} target="_blank" rel="noreferrer" className="funfact-link">
            {getSourceLabel(href, sourceLabel)}
          </a>
        </div>
      </div>
    </div>
  )
}
