import { useId } from 'react'
import type { DeviceKind } from '../../types'

interface DeviceArtProps {
  kind: DeviceKind
  finish: string
  /** Screen wallpaper tint. */
  accent?: string
  className?: string
  title?: string
}

/**
 * Temporary, locally-drawn product illustrations. Used whenever no real photograph
 * has been mapped in data/assets.ts, so a broken image can never appear.
 */
export function DeviceArt({ kind, finish, accent = '#8b5cf6', className, title }: DeviceArtProps) {
  const uid = useId().replace(/:/g, '')
  const g = (name: string) => `${name}-${uid}`
  const url = (name: string) => `url(#${g(name)})`

  const defs = (
    <defs>
      <linearGradient id={g('body')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={finish} stopOpacity="0.82" />
        <stop offset="0.5" stopColor={finish} />
        <stop offset="1" stopColor="#000" stopOpacity="0.55" />
      </linearGradient>
      <linearGradient id={g('sheen')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id={g('screen')} x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor={accent} />
        <stop offset="0.55" stopColor="#1b1530" />
        <stop offset="1" stopColor="#07060b" />
      </linearGradient>
      <radialGradient id={g('glow')} cx="0.3" cy="0.25" r="0.8">
        <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={g('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.28" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
    </defs>
  )

  const shadow = (cx: number, cy: number, rx: number, ry: number) => (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={url('shadow')} />
  )

  let art: React.ReactNode
  switch (kind) {
    case 'phone':
      art = (
        <>
          {shadow(200, 372, 120, 16)}
          {/* back device */}
          <g transform="rotate(-9 175 200)">
            <rect x="96" y="44" width="150" height="306" rx="32" fill={url('body')} />
            <rect x="96" y="44" width="150" height="306" rx="32" fill={url('sheen')} />
            <rect x="110" y="60" width="74" height="78" rx="22" fill="#000" fillOpacity="0.28" />
            <circle cx="132" cy="82" r="14" fill="#0c0c0f" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
            <circle cx="162" cy="116" r="14" fill="#0c0c0f" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
            <circle cx="132" cy="82" r="5" fill="#2b3a66" />
            <circle cx="162" cy="116" r="5" fill="#2b3a66" />
          </g>
          {/* front device */}
          <g transform="rotate(6 250 210)">
            <rect x="182" y="58" width="150" height="306" rx="32" fill={url('body')} />
            <rect x="188" y="64" width="138" height="294" rx="27" fill={url('screen')} />
            <rect x="188" y="64" width="138" height="294" rx="27" fill={url('glow')} />
            <rect x="236" y="76" width="42" height="12" rx="6" fill="#000" />
          </g>
        </>
      )
      break
    case 'foldable':
      art = (
        <>
          {shadow(200, 372, 140, 16)}
          <g transform="rotate(-6 200 210)">
            <rect x="70" y="56" width="132" height="300" rx="20" fill={url('body')} />
            <rect x="198" y="56" width="132" height="300" rx="20" fill={url('body')} />
            <rect x="76" y="62" width="250" height="288" rx="16" fill={url('screen')} />
            <rect x="76" y="62" width="250" height="288" rx="16" fill={url('glow')} />
            <rect x="198" y="62" width="4" height="288" fill="#000" fillOpacity="0.25" />
            <circle cx="290" cy="80" r="5" fill="#000" />
          </g>
        </>
      )
      break
    case 'laptop':
      art = (
        <>
          {shadow(200, 330, 175, 14)}
          <rect x="70" y="80" width="260" height="176" rx="14" fill={url('body')} />
          <rect x="78" y="88" width="244" height="160" rx="8" fill={url('screen')} />
          <rect x="78" y="88" width="244" height="160" rx="8" fill={url('glow')} />
          <rect x="186" y="88" width="28" height="7" rx="3.5" fill="#000" />
          <path d="M34 262 H366 L350 300 Q348 306 340 306 H60 Q52 306 50 300 Z" fill={url('body')} />
          <path d="M34 262 H366 L362 270 H38 Z" fill="#fff" fillOpacity="0.28" />
          <rect x="170" y="262" width="60" height="6" rx="3" fill="#000" fillOpacity="0.25" />
        </>
      )
      break
    case 'headphones':
      art = (
        <>
          {shadow(200, 360, 130, 14)}
          <path
            d="M96 230 C96 110 150 62 200 62 C250 62 304 110 304 230"
            fill="none"
            stroke={finish}
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M96 230 C96 110 150 62 200 62 C250 62 304 110 304 230"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.22"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="62" y="196" width="80" height="140" rx="38" fill={url('body')} />
          <rect x="258" y="196" width="80" height="140" rx="38" fill={url('body')} />
          <rect x="62" y="196" width="80" height="140" rx="38" fill={url('sheen')} />
          <rect x="258" y="196" width="80" height="140" rx="38" fill={url('sheen')} />
          <rect x="128" y="214" width="20" height="104" rx="10" fill="#000" fillOpacity="0.35" />
          <rect x="252" y="214" width="20" height="104" rx="10" fill="#000" fillOpacity="0.35" />
        </>
      )
      break
    case 'earbuds':
      art = (
        <>
          {shadow(200, 350, 120, 14)}
          <rect x="110" y="180" width="180" height="150" rx="56" fill={url('body')} />
          <rect x="110" y="180" width="180" height="150" rx="56" fill={url('sheen')} />
          <path d="M112 236 H288" stroke="#000" strokeOpacity="0.15" strokeWidth="2" />
          <circle cx="200" cy="268" r="5" fill="#000" fillOpacity="0.3" />
          <g transform="rotate(-18 150 120)">
            <ellipse cx="150" cy="112" rx="34" ry="30" fill={url('body')} />
            <rect x="138" y="118" width="22" height="66" rx="11" fill={url('body')} />
          </g>
          <g transform="rotate(18 250 120)">
            <ellipse cx="250" cy="112" rx="34" ry="30" fill={url('body')} />
            <rect x="240" y="118" width="22" height="66" rx="11" fill={url('body')} />
          </g>
        </>
      )
      break
    case 'watch':
      art = (
        <>
          {shadow(200, 372, 90, 12)}
          <rect x="150" y="22" width="100" height="120" rx="26" fill={finish} />
          <rect x="150" y="258" width="100" height="120" rx="26" fill={finish} />
          <rect x="150" y="22" width="100" height="356" rx="26" fill={url('sheen')} />
          <rect x="112" y="108" width="176" height="184" rx="50" fill={url('body')} />
          <rect x="124" y="120" width="152" height="160" rx="40" fill="#050507" />
          <rect x="132" y="128" width="136" height="144" rx="34" fill={url('screen')} />
          <text x="200" y="214" textAnchor="middle" fill="#fff" fontSize="40" fontWeight="600" fontFamily="Inter, sans-serif">
            10:09
          </text>
          <rect x="286" y="160" width="10" height="34" rx="5" fill={finish} />
        </>
      )
      break
    case 'tablet':
      art = (
        <>
          {shadow(200, 360, 160, 14)}
          <g transform="rotate(-4 200 200)">
            <rect x="60" y="70" width="280" height="270" rx="24" fill={url('body')} />
            <rect x="70" y="80" width="260" height="250" rx="16" fill={url('screen')} />
            <rect x="70" y="80" width="260" height="250" rx="16" fill={url('glow')} />
          </g>
          <g transform="rotate(32 300 120)">
            <rect x="290" y="30" width="14" height="190" rx="7" fill="#f4f4f5" />
            <path d="M290 220 L297 244 L304 220 Z" fill="#e4e4e7" />
          </g>
        </>
      )
      break
    case 'charger':
      art = (
        <>
          {shadow(200, 340, 110, 14)}
          <rect x="128" y="130" width="144" height="190" rx="28" fill={url('body')} />
          <rect x="128" y="130" width="144" height="190" rx="28" fill={url('sheen')} />
          <rect x="166" y="70" width="14" height="70" rx="5" fill="#b8b8bd" />
          <rect x="220" y="70" width="14" height="70" rx="5" fill="#b8b8bd" />
          <rect x="182" y="290" width="36" height="12" rx="6" fill="#000" fillOpacity="0.5" />
        </>
      )
      break
    case 'cable':
      art = (
        <>
          {shadow(200, 350, 130, 12)}
          <path
            d="M110 90 C110 220 300 140 290 250 C282 330 140 300 150 220 C158 160 250 190 250 300"
            fill="none"
            stroke={finish}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M110 90 C110 220 300 140 290 250 C282 330 140 300 150 220 C158 160 250 190 250 300"
            fill="none"
            stroke="#000"
            strokeOpacity="0.12"
            strokeWidth="16"
            strokeDasharray="3 5"
          />
          <rect x="96" y="44" width="28" height="56" rx="8" fill="#d4d4d8" />
          <rect x="236" y="296" width="28" height="56" rx="8" fill="#d4d4d8" />
        </>
      )
      break
    case 'powerbank':
      art = (
        <>
          {shadow(200, 350, 120, 14)}
          <rect x="120" y="70" width="160" height="270" rx="30" fill={url('body')} />
          <rect x="120" y="70" width="160" height="270" rx="30" fill={url('sheen')} />
          <rect x="146" y="100" width="108" height="64" rx="12" fill="#050507" />
          <text x="200" y="142" textAnchor="middle" fill={accent} fontSize="26" fontWeight="700" fontFamily="Inter, sans-serif">
            100%
          </text>
          <rect x="160" y="300" width="32" height="10" rx="5" fill="#000" fillOpacity="0.5" />
          <rect x="208" y="300" width="32" height="10" rx="5" fill="#000" fillOpacity="0.5" />
        </>
      )
      break
    case 'pencil':
      art = (
        <>
          {shadow(200, 350, 140, 12)}
          <g transform="rotate(-38 200 200)">
            <rect x="70" y="186" width="250" height="28" rx="14" fill={finish} />
            <rect x="70" y="186" width="250" height="28" rx="14" fill={url('sheen')} />
            <path d="M320 186 L366 200 L320 214 Z" fill="#e4e4e7" />
            <rect x="118" y="186" width="2" height="28" fill="#000" fillOpacity="0.1" />
          </g>
        </>
      )
      break
    case 'mouse':
      art = (
        <>
          {shadow(200, 350, 110, 14)}
          <path d="M200 60 C276 60 300 150 296 230 C292 310 250 340 200 340 C150 340 108 310 104 230 C100 150 124 60 200 60 Z" fill={url('body')} />
          <path d="M200 60 C276 60 300 150 296 230 C292 310 250 340 200 340 C150 340 108 310 104 230 C100 150 124 60 200 60 Z" fill={url('sheen')} />
          <path d="M200 62 V170" stroke="#000" strokeOpacity="0.3" strokeWidth="3" />
          <rect x="190" y="96" width="20" height="44" rx="10" fill="#111" />
        </>
      )
      break
    case 'pcpart':
      art = (
        <>
          {shadow(200, 330, 120, 12)}
          <rect x="90" y="90" width="220" height="220" rx="18" fill={url('body')} />
          <rect x="140" y="140" width="120" height="120" rx="10" fill="#111" stroke={accent} strokeWidth="3" />
          <rect x="165" y="165" width="70" height="70" rx="6" fill={accent} opacity="0.8" />
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i}>
              <rect x={150 + i * 18} y="100" width="6" height="30" rx="2" fill="#c9c9cf" />
              <rect x={150 + i * 18} y="270" width="6" height="30" rx="2" fill="#c9c9cf" />
            </g>
          ))}
        </>
      )
      break
    case 'keyboard':
      art = (
        <>
          {shadow(200, 300, 175, 12)}
          <rect x="30" y="140" width="340" height="140" rx="18" fill={url('body')} />
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 11 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={44 + c * 29.5}
                y={154 + r * 29}
                width="24"
                height="23"
                rx="5"
                fill="#fff"
                stroke="#000"
                strokeOpacity="0.08"
              />
            )),
          )}
        </>
      )
      break
  }

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      {title ? <title>{title}</title> : null}
      {defs}
      {art}
    </svg>
  )
}
