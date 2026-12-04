import { motion, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { departmentImages } from '../../data/assets'
import { categoryCount } from '../../data/products'
import type { Category } from '../../types'
import { CategoryIcon } from '../common/CategoryIcon'

/** Max tilt in degrees when a corner is pressed. */
const MAX_TILT = 9
const PRESS_DEPTH = -26
/** Gentler tilt while merely hovering (team request: cards move backward on hover). */
const HOVER_TILT = 5
const HOVER_DEPTH = -14
const NAV_DELAY_MS = 260

export function DepartmentCard({ category, area }: { category: Category; area: string }) {
  const navigate = useNavigate()
  const ref = useRef<HTMLAnchorElement>(null)
  const pressed = useRef(false)
  const spring = { stiffness: 260, damping: 17, mass: 0.7 }
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  const z = useSpring(0, spring)
  const count = categoryCount(category.slug)
  const [imgFailed, setImgFailed] = useState(false)
  const image = imgFailed ? undefined : departmentImages[category.slug]

  /**
   * Pointer position relative to the card centre, normalised to -1..1.
   * rotateY(+θ) pushes the right edge away; rotateX(+θ) pushes the top edge away,
   * so the pressed corner always tilts back into the screen.
   */
  const tiltTo = (clientX: number, clientY: number, tilt: number, depth: number) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1))
    const ny = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1))
    rotateY.set(nx * tilt)
    rotateX.set(-ny * tilt)
    z.set(depth)
  }

  const press = (clientX: number, clientY: number) => {
    tiltTo(clientX, clientY, MAX_TILT, PRESS_DEPTH)
    pressed.current = true
  }

  /** Hover: the card eases back, leaning away under the cursor. */
  const hover = (e: React.PointerEvent) => {
    if (pressed.current || e.pointerType === 'touch') return
    tiltTo(e.clientX, e.clientY, HOVER_TILT, HOVER_DEPTH)
  }

  const release = () => {
    pressed.current = false
    rotateX.set(0)
    rotateY.set(0)
    z.set(0)
  }

  return (
    <motion.a
      ref={ref}
      href={`/shop/${category.slug}`}
      className={`dept-card dept-card--${area} ${image ? 'dept-card--photo' : ''}`}
      style={
        {
          gridArea: area,
          rotateX,
          rotateY,
          z,
          background: category.cardBackground,
          color: category.cardForeground,
          '--accent': category.accent,
        } as unknown as React.CSSProperties
      }
      onPointerDown={(e) => {
        // Capture so the tilting corner can't slip out from under the pointer mid-press.
        e.currentTarget.setPointerCapture(e.pointerId)
        press(e.clientX, e.clientY)
      }}
      onPointerMove={hover}
      onPointerUp={(e) => {
        release()
        hover(e)
      }}
      onPointerLeave={() => !pressed.current && release()}
      onLostPointerCapture={() => pressed.current && release()}
      onPointerCancel={release}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          const r = ref.current?.getBoundingClientRect()
          if (r) press(r.left + r.width * 0.75, r.top + r.height * 0.75)
        }
      }}
      onKeyUp={release}
      onClick={(e) => {
        e.preventDefault()
        release()
        // Let the spring return play before navigating to the department.
        window.setTimeout(() => navigate(`/shop/${category.slug}`), NAV_DELAY_MS)
      }}
      data-testid={`dept-${category.slug}`}
      aria-label={`${category.name}, ${count} devices`}
    >
      {image ? (
        <>
          <img className="dept-card__img" src={image} alt="" loading="lazy" onError={() => setImgFailed(true)} />
          <span className="dept-card__scrim" aria-hidden="true" />
        </>
      ) : null}
      <div className="dept-card__top">
        <span className="dept-card__icon">
          <CategoryIcon slug={category.slug} size={22} strokeWidth={1.7} />
        </span>
        <span className="dept-card__num tabular">{category.number}</span>
      </div>
      <div className="dept-card__bottom">
        <span className="dept-card__count">
          {count} {count === 1 ? 'device' : 'devices'}
        </span>
        <span className="dept-card__name">{category.name}</span>
      </div>
    </motion.a>
  )
}
