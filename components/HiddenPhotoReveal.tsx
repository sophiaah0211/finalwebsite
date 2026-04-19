'use client'

import Image from 'next/image'
import { useState } from 'react'

type HiddenPhotoRevealProps = {
  imageSrc: string
  alt: string
}

export default function HiddenPhotoReveal({ imageSrc, alt }: HiddenPhotoRevealProps) {
  const [revealed, setRevealed] = useState(false)
  const [cursor, setCursor] = useState({ x: '26%', y: '54%' })

  return (
    <button
      type="button"
      className={`hidden-photo-card ${revealed ? 'is-revealed' : ''}`}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        const x = `${((event.clientX - bounds.left) / bounds.width) * 100}%`
        const y = `${((event.clientY - bounds.top) / bounds.height) * 100}%`
        setCursor({ x, y })
      }}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocus={() => setRevealed(true)}
      onBlur={() => setRevealed(false)}
      onClick={() => setRevealed((current) => !current)}
      style={
        {
          '--reveal-x': cursor.x,
          '--reveal-y': cursor.y,
        } as React.CSSProperties
      }
      aria-pressed={revealed}
      aria-label="Reveal hidden Texas Roadhouse photo"
    >
      <div className="hidden-photo-image-wrap">
        <Image src={imageSrc} alt={alt} fill className="hidden-photo-image" />
        <div className="hidden-photo-ink" aria-hidden="true" />
        <div className="hidden-photo-gloss" aria-hidden="true" />
      </div>
    </button>
  )
}
