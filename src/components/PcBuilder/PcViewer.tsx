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

const dash = { fill: 'none', stroke: '#d3cfe2', strokeDasharray: '5 5', strokeWidth: 1.5 }
const label = (x: number, y: number, t: string) => (
  <text x={x} y={y} textAnchor="middle" fontSize="9" fill="#9a97ad" fontFamily="Inter, sans-serif">
    {t}
  </text>
)

function Fan({ cx, cy, r, spin }: { cx: number; cy: number; r: number; spin?: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#d6d1e6" strokeWidth="2" />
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
      <circle cx={cx} cy={cy} r={r * 0.18} fill="#e9e5f6" />
    </g>
  )
}

/**
 * Simple component view (team request): just the parts, drawn flat on the white stage with
 * light fills, laid out where they sit in a case. The layer still turns (rotateY), zooms and
 * opens up; chosen parts appear in place of their dashed outlines.
 */
export function PcViewer({ parts, rotateY, scale, highlight, explode }: PcViewerProps) {
  // Shrink the case a little as it opens so the spread-out parts stay in frame.
  const openScale = useTransform(explode, (e) => 1 - e * 0.28)
  const has = (s: PcSlot) => Boolean(parts[s])

  return (
    <div className="pcv-stage">
      <motion.div className="pcv-box" style={{ rotateY, scale }}>
          <motion.svg viewBox="0 0 300 420" className="pcv-svg" role="img" aria-label="Your PC build preview" style={{ scale: openScale }}>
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
              <rect x="34" y="34" width="200" height="250" rx="8" fill="#f5f2ff" stroke="#ddd3fb" strokeWidth="1.5" />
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
              <rect x="104" y="70" width="56" height="56" rx="6" fill="#e6e6ec" stroke="#cfcfd9" />
              <rect x="116" y="82" width="32" height="32" rx="4" fill="#d2d2dc" />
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
                <rect key={x} x={x} y="56" width="7" height="98" rx="2" fill={i === 1 ? '#ede9fe' : '#ddd6fe'} stroke={ACCENT} strokeOpacity="0.6" />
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
              <rect x="70" y="160" width="90" height="16" rx="4" fill="#efeff4" stroke="#d3d3de" />
              <rect x="78" y="164" width="22" height="8" rx="2" fill="#c9c9d6" />
              <rect x="106" y="164" width="22" height="8" rx="2" fill="#c9c9d6" />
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
              <rect x="30" y="206" width="236" height="52" rx="8" fill="#f7f6fb" stroke="#d6d1e6" />
              <rect x="30" y="252" width="236" height="6" rx="3" fill={ACCENT} opacity="0.85" />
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
              <rect x="20" y="318" width="260" height="78" rx="10" fill="#f1f0f6" stroke="#d6d1e6" />
              <text x="150" y="362" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9a97ad" letterSpacing="3" fontFamily="Inter, sans-serif">
                {parts.power?.brand ?? 'PSU'}
              </text>
            </Slot>

            {/* case: a plain outline once chosen */}
            {has('case') ? (
              <rect x="6" y="6" width="288" height="408" rx="16" fill="none" stroke={ACCENT} strokeOpacity="0.7" strokeWidth="2" />
            ) : (
              <>
                <rect x="6" y="6" width="288" height="408" rx="16" {...dash} />
                {label(150, 304, 'Case')}
              </>
            )}
          </motion.svg>
      </motion.div>
      <div className="pcv-floor" />
    </div>
  )
}
