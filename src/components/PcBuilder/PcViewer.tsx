import { AnimatePresence, motion, useTransform, type MotionValue } from 'framer-motion'
import type { PcPart, PcSlot } from '../../data/pcParts'

interface PcViewerProps {
  parts: Partial<Record<PcSlot, PcPart>>
  rotateY: MotionValue<number>
  scale: MotionValue<number>
  highlight: PcSlot
  /** 0 = assembled, 1 = fully "opened up" (exploded view). */
  explode: MotionValue<number>
}

const ACCENT = '#8b5cf6'

/** A slot drawn as a dashed placeholder until a part is chosen, then as the real component. */
function Slot({
  on,
  hot,
  children,
  ghost,
  explode,
  dx = 0,
  dy = 0,
}: {
  on: boolean
  hot: boolean
  children: React.ReactNode
  ghost: React.ReactNode
  explode: MotionValue<number>
  /** Where this part travels (SVG units) when the build is fully opened up. */
  dx?: number
  dy?: number
}) {
  const x = useTransform(explode, (e) => e * dx)
  const y = useTransform(explode, (e) => e * dy)
  return (
    <motion.g className={`pcv-slot ${hot ? 'is-hot' : ''}`} style={{ x, y }}>
      <AnimatePresence mode="wait" initial={false}>
        {on ? (
          <motion.g
            key="on"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            {children}
          </motion.g>
        ) : (
          <motion.g key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {ghost}
          </motion.g>
        )}
      </AnimatePresence>
    </motion.g>
  )
}

const dash = { fill: 'none', stroke: 'rgba(255,255,255,0.22)', strokeDasharray: '5 5', strokeWidth: 1.5 }
const label = (x: number, y: number, t: string) => (
  <text x={x} y={y} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.42)" fontFamily="Inter, sans-serif">
    {t}
  </text>
)

function Fan({ cx, cy, r, spin }: { cx: number; cy: number; r: number; spin?: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#101016" stroke={ACCENT} strokeOpacity="0.75" strokeWidth="2" className="pcv-rgb" />
      <g className={spin ? 'pcv-spin' : undefined} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {[0, 72, 144, 216, 288].map((a) => (
          <path
            key={a}
            d={`M${cx} ${cy} q ${r * 0.5} ${-r * 0.2} ${r * 0.78} ${-r * 0.55}`}
            stroke={ACCENT}
            strokeOpacity="0.85"
            strokeWidth={r * 0.22}
            strokeLinecap="round"
            fill="none"
            transform={`rotate(${a} ${cx} ${cy})`}
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r * 0.18} fill="#23232c" />
    </g>
  )
}

/**
 * A black mid-tower (team reference photo): a CSS 3D box whose side is a tinted glass panel
 * showing the interior SVG, a front panel with two triangular mesh sections and an RGB strip,
 * a mesh top and feet. It turns (rotateY), zooms, floats gently and "opens up": chosen parts
 * light up inside, fans spin, and the exploded view pulls them out through the glass.
 */
export function PcViewer({ parts, rotateY, scale, highlight, explode }: PcViewerProps) {
  // Shrink the case a little as it opens so the spread-out parts stay in frame.
  const openScale = useTransform(explode, (e) => 1 - e * 0.28)
  const has = (s: PcSlot) => Boolean(parts[s])

  return (
    <div className="pcv-stage">
      <motion.div className={`pcv-box ${has('case') ? 'has-case' : ''}`} style={{ rotateY, scale }}>
        <div className="pcv-face pcv-face--back" />
        <div className="pcv-face pcv-face--left" />
        <div className="pcv-face pcv-face--top">
          <span className="pcv-top-mesh" />
        </div>
        <div className="pcv-face pcv-face--bottom" />
        {/* Case front: two triangular mesh sections, power button and an RGB strip. */}
        <div className="pcv-face pcv-face--right">
          <span className="pcv-mesh pcv-mesh--upper" />
          <span className="pcv-mesh pcv-mesh--lower" />
          <span className="pcv-rgb-strip" />
          <span className="pcv-power" />
        </div>
        {/* Side: tempered glass over the interior. */}
        <div className="pcv-face pcv-face--front">
          <motion.svg viewBox="0 0 300 420" className="pcv-svg" role="img" aria-label="Your PC build preview" style={{ scale: openScale }}>
            {/* interior: back plate, cable grommets, rear fan, PSU shroud */}
            <rect x="0" y="0" width="300" height="420" rx="6" fill="#0a0a0e" />
            {[70, 120, 170].map((y) => (
              <rect key={y} x="246" y={y} width="10" height="34" rx="5" fill="#15151b" />
            ))}
            <rect x="12" y="300" width="276" height="112" rx="6" fill="#111116" />
            {/* motherboard */}
            <Slot
              explode={explode}
              dx={0}
              dy={0}
              on={has('motherboard')}
              hot={highlight === 'motherboard'}
              ghost={
                <>
                  <rect x="34" y="34" width="200" height="250" rx="6" {...dash} />
                  {label(134, 270, 'Motherboard')}
                </>
              }
            >
              <rect x="34" y="34" width="200" height="250" rx="6" fill="#16161d" stroke="#2c2c38" strokeWidth="1.5" />
              {[64, 96, 128, 160, 192, 224, 256].map((y) => (
                <path key={y} d={`M44 ${y} H96 l10 8 H224`} stroke="#262633" strokeWidth="1" fill="none" />
              ))}
              <rect x="44" y="44" width="30" height="56" rx="3" fill="#22222b" />
            </Slot>

            {/* processor */}
            <Slot
              explode={explode}
              dx={-20}
              dy={-95}
              on={has('processor')}
              hot={highlight === 'processor'}
              ghost={
                <>
                  <rect x="104" y="70" width="56" height="56" rx="4" {...dash} />
                  {label(132, 102, 'CPU')}
                </>
              }
            >
              <rect x="104" y="70" width="56" height="56" rx="4" fill="#3a3a44" stroke="#55555f" />
              <rect x="116" y="82" width="32" height="32" rx="3" fill="#9a9aa6" />
            </Slot>

            {/* cooler sits over the CPU */}
            <Slot
              explode={explode}
              dx={-150}
              dy={-120}
              on={has('cooler')}
              hot={highlight === 'cooler'}
              ghost={
                <>
                  <circle cx="132" cy="98" r="40" {...dash} />
                  {label(132, 150, 'Cooler')}
                </>
              }
            >
              <Fan cx={132} cy={98} r={40} spin />
            </Slot>

            {/* memory */}
            <Slot
              explode={explode}
              dx={150}
              dy={-100}
              on={has('memory')}
              hot={highlight === 'memory'}
              ghost={
                <>
                  <rect x="186" y="56" width="30" height="98" rx="3" {...dash} />
                  {label(201, 168, 'RAM')}
                </>
              }
            >
              {[186, 196, 206].map((x, i) => (
                <g key={x}>
                  <rect x={x} y="56" width="7" height="98" rx="2" fill={i === 1 ? '#1f1f27' : '#26262f'} />
                  <rect x={x} y="56" width="7" height="10" rx="2" fill={ACCENT} className="pcv-rgb" />
                </g>
              ))}
            </Slot>

            {/* storage (M.2) */}
            <Slot
              explode={explode}
              dx={-160}
              dy={30}
              on={has('storage')}
              hot={highlight === 'storage'}
              ghost={
                <>
                  <rect x="70" y="160" width="90" height="16" rx="3" {...dash} />
                  {label(115, 192, 'Storage')}
                </>
              }
            >
              <rect x="70" y="160" width="90" height="16" rx="3" fill="#202028" stroke="#3a3a46" />
              <rect x="78" y="164" width="22" height="8" rx="1" fill="#4a4a56" />
              <rect x="106" y="164" width="22" height="8" rx="1" fill="#4a4a56" />
            </Slot>

            {/* graphics card */}
            <Slot
              explode={explode}
              dx={40}
              dy={95}
              on={has('graphics')}
              hot={highlight === 'graphics'}
              ghost={
                <>
                  <rect x="30" y="206" width="236" height="52" rx="6" {...dash} />
                  {label(148, 236, 'Graphics card')}
                </>
              }
            >
              <rect x="30" y="206" width="236" height="52" rx="6" fill="#18181f" stroke="#33333f" />
              <rect x="30" y="252" width="236" height="6" rx="3" fill={ACCENT} className="pcv-rgb" />
              <Fan cx={90} cy={230} r={20} spin />
              <Fan cx={150} cy={230} r={20} spin />
              <Fan cx={210} cy={230} r={20} spin />
            </Slot>

            {/* PSU shroud */}
            <Slot
              explode={explode}
              dx={0}
              dy={150}
              on={has('power')}
              hot={highlight === 'power'}
              ghost={
                <>
                  <rect x="20" y="318" width="260" height="78" rx="8" {...dash} />
                  {label(150, 360, 'Power supply')}
                </>
              }
            >
              <rect x="20" y="318" width="260" height="78" rx="8" fill="#17171d" stroke="#2a2a34" />
              <text x="150" y="362" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5d5d6b" letterSpacing="3" fontFamily="Inter, sans-serif">
                {parts.power?.brand ?? 'PSU'}
              </text>
            </Slot>

            {/* until a case is chosen, say so on the glass */}
            {has('case') ? null : label(150, 304, 'Choose a case')}
          </motion.svg>
          <span className="pcv-glass" aria-hidden="true" />
        </div>
      </motion.div>
      <div className="pcv-floor" />
    </div>
  )
}
