type ServerAvatarProps = {
  person: 'alexia' | 'grace' | 'kayla' | 'noelle'
  isSpeaking?: boolean
}

const palette = {
  skin: '#f1c7a7',
  shadow: '#d89f7d',
  red: '#bf3d28',
  gold: '#f3b23c',
  cream: '#fff7eb',
  brown: '#4f3426',
  blonde: '#e7c35e',
  brunette: '#5a3729',
  black: '#2a1d18',
  redhead: '#a6522b',
  shirt: '#f7f0e7',
  denim: '#6f8dab',
}

export default function ServerAvatar({ person, isSpeaking = false }: ServerAvatarProps) {
  const isAlexia = person === 'alexia'
  const isGrace = person === 'grace'
  const isNoelle = person === 'noelle'

  return (
    <div className={`voice-avatar ${isSpeaking ? 'is-playing' : ''}`}>
      <div className="voice-avatar-frame">
        <div className="server-avatar-art" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="h-[88px] w-[88px]">
            <defs>
              <linearGradient id={`bg-${person}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff6e9" />
                <stop offset="100%" stopColor="#f6dcc0" />
              </linearGradient>
            </defs>

            <circle cx="60" cy="60" r="60" fill={`url(#bg-${person})`} />

            <ellipse
              cx="60"
              cy="112"
              rx="34"
              ry="22"
              fill={isAlexia ? '#43322a' : isGrace ? palette.shirt : isNoelle ? palette.red : palette.denim}
              opacity="0.92"
            />

            {isAlexia ? (
              <>
                <path
                  d="M28 60C29 34 43 20 61 20C80 20 94 36 93 60C92 77 84 90 75 100L66 85L55 102C41 94 29 79 28 60Z"
                  fill={palette.black}
                />
                <path
                  d="M35 63C36 84 48 97 60 97C72 97 84 84 85 63L83 55L37 55Z"
                  fill={palette.skin}
                />
                <path d="M44 99H76L70 112H50Z" fill="#f0e2d2" opacity="0.92" />
              </>
            ) : isGrace ? (
              <>
                <path
                  d="M29 63C29 37 43 22 61 22C80 22 92 37 92 61C92 79 84 94 74 102L64 84L50 102C38 94 29 81 29 63Z"
                  fill={palette.brunette}
                />
                <path
                  d="M34 64C35 86 48 99 60 99C72 99 84 86 86 64L84 56L36 56Z"
                  fill={palette.skin}
                />
              </>
            ) : isNoelle ? (
              <>
                <path
                  d="M26 61C28 34 43 20 60 20C79 20 93 37 92 61C91 80 83 94 73 102L66 84L53 104C39 95 28 82 26 61Z"
                  fill={palette.redhead}
                />
                <path
                  d="M34 64C35 85 48 98 60 98C72 98 84 85 86 64L84 56L36 56Z"
                  fill={palette.skin}
                />
              </>
            ) : (
              <>
                <path
                  d="M27 61C28 35 42 20 60 20C79 20 92 36 93 60C94 81 85 96 75 103L67 82L53 104C39 95 28 81 27 61Z"
                  fill={palette.blonde}
                />
                <path
                  d="M34 63C35 84 48 98 60 98C72 98 84 85 86 63L84 56L36 56Z"
                  fill={palette.skin}
                />
              </>
            )}

            <path d="M40 55C46 49 74 49 80 55" stroke={palette.shadow} strokeWidth="2" fill="none" opacity="0.4" />
            <circle cx="48" cy="62" r="2.5" fill={palette.brown} />
            <circle cx="72" cy="62" r="2.5" fill={palette.brown} />
            <path d="M54 73C58 77 64 77 68 73" stroke={palette.red} strokeWidth="2.6" fill="none" strokeLinecap="round" />

            <path
              d="M24 35L30 23H90L96 35L87 42H33Z"
              fill={palette.red}
            />
            <rect x="29" y="35" width="62" height="12" rx="6" fill="#762617" />
            <rect x="46" y="27" width="28" height="13" rx="5" fill={palette.cream} />
            <text
              x="60"
              y="36"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill={palette.red}
              style={{ letterSpacing: '0.06em' }}
            >
              TXRH
            </text>
          </svg>
        </div>
      </div>
      <div className="voice-bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}
