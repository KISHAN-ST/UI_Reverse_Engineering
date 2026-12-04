import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { heroImages } from '../../data/assets'
import { categories } from '../../data/categories'
import type { Category } from '../../types'
import { ProductImage } from '../common/ProductImage'

const COUNT = categories.length
const STEP = 360 / COUNT
/** Degrees of rotation per pixel dragged. */
const DRAG_SENSITIVITY = 0.32
/** Max tilt (deg) toward a top-down view when the cursor is at the top of the stage. */
const TOP_VIEW_TILT = 36

const mod = (n: number, m: number) => ((n % m) + m) % m

export interface HeroRingHandle {
  goTo: (index: number) => void
}

interface HeroRingProps {
  active: number
  onActiveChange: (index: number) => void
  onOpenCategory: (index: number) => void
  reducedMotion: boolean
  /** Called on any direct interaction, so timed auto-rotation can back off. */
  onInteract?: () => void
  ref?: Ref<HeroRingHandle>
}

/**
 * A true 3D carousel: each product card is placed with rotateY(i·60°) translateZ(R)
 * inside a preserve-3d ring, and the whole ring rotates. Dragging writes straight to a
 * motion value (no React state per pointer move); a spring follows it.
 */
export function HeroRing({ active, onActiveChange, onOpenCategory, reducedMotion, onInteract, ref }: HeroRingProps) {
  const target = useMotionValue(-active * STEP)
  const rotation = useSpring(target, reducedMotion ? { stiffness: 1000, damping: 100 } : { stiffness: 110, damping: 20, mass: 0.9 })
  // Pointer position over the stage, normalised to -1..1, used for the hover parallax.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spx = useSpring(px, { stiffness: 150, damping: 18 })
  const spy = useSpring(py, { stiffness: 150, damping: 18 })
  // Camera tilt: cursor in the upper part of the stage swings the ring toward a top-down view.
  const tiltTarget = useMotionValue(0)
  const tilt = useSpring(tiltTarget, { stiffness: 70, damping: 16, mass: 1 })
  // Shrink a little as the ring tips over, so the top view stays inside the hero.
  const tiltScale = useTransform(tilt, (t) => 1 + (t / TOP_VIEW_TILT) * 0.2)
  const tiltY = useTransform(tilt, (t) => `${(t / TOP_VIEW_TILT) * 6}%`)
  const [hovering, setHovering] = useState(false)
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number; start: number; moved: number; lastX: number; lastT: number; v: number } | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const snapTo = useCallback(
    (index: number) => {
      target.set(-index * STEP)
      onActiveChange(mod(index, COUNT))
    },
    [target, onActiveChange],
  )

  /** Rotate the shortest way to a category index (0..5). */
  const goTo = useCallback(
    (i: number) => {
      const base = Math.round(-target.get() / STEP)
      const diff = mod(i - mod(base, COUNT) + COUNT / 2, COUNT) - COUNT / 2
      snapTo(base + diff)
    },
    [target, snapTo],
  )

  useImperativeHandle(ref, () => ({ goTo }), [goTo])

  // Keep the ring in sync if `active` is changed by something other than the ring.
  useEffect(() => {
    const current = mod(Math.round(-target.get() / STEP), COUNT)
    if (current !== active) goTo(active)
  }, [active, goTo, target])

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    onInteract?.()
    drag.current = { x: e.clientX, start: target.get(), moved: 0, lastX: e.clientX, lastT: performance.now(), v: 0 }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const el = stageRef.current
    if (el) {
      const r = el.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1
      px.set(nx)
      py.set(ny)
      if (!reducedMotion && e.pointerType !== 'touch') {
        // Upper ~60% of the stage blends from eye level (0°) to a top view (−36°).
        const k = Math.max(0, Math.min(1, (0.2 - ny) / 1.2))
        tiltTarget.set(-TOP_VIEW_TILT * k * k * (3 - 2 * k))
      }
    }
    const d = drag.current
    if (!d) return
    onInteract?.()
    const dx = e.clientX - d.x
    d.moved = Math.max(d.moved, Math.abs(dx))
    if (d.moved > 4 && !dragging) setDragging(true)
    const now = performance.now()
    const dt = Math.max(1, now - d.lastT)
    d.v = (e.clientX - d.lastX) / dt
    d.lastX = e.clientX
    d.lastT = now
    target.set(d.start + dx * DRAG_SENSITIVITY)
  }

  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    setDragging(false)
    if (!d) return
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
    }
    if (d.moved <= 4) {
      // A click, not a drag: rotate to the clicked card (or open it if already active).
      const cardEl = (document.elementsFromPoint(e.clientX, e.clientY) as HTMLElement[]).find((n) =>
        n.dataset?.ringIndex !== undefined,
      )
      if (cardEl) {
        const i = Number(cardEl.dataset.ringIndex)
        if (i === active) onOpenCategory(i)
        else goTo(i)
      }
      return
    }
    // Snap to the nearest card, nudged by flick velocity.
    const projected = target.get() + d.v * 80 * DRAG_SENSITIVITY
    snapTo(Math.round(-projected / STEP))
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    onInteract?.()
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(mod(active + 1, COUNT))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(mod(active - 1, COUNT))
    } else if (e.key === 'Enter') {
      onOpenCategory(active)
    }
  }

  return (
    <div
      ref={stageRef}
      className={`ring-stage ${dragging ? 'is-dragging' : ''}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Product categories ring. Drag, or use the left and right arrow keys, to rotate."
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => {
        setHovering(false)
        animate(px, 0, { duration: 0.6 })
        animate(py, 0, { duration: 0.6 })
        tiltTarget.set(0)
      }}
      onKeyDown={onKeyDown}
      data-testid="hero-ring"
    >
      <motion.div
        className="ring-tilt"
        style={{ rotateX: tilt, scale: tiltScale, y: tiltY }}
        data-testid="hero-ring-tilt"
      >
      <motion.div className="ring" style={{ rotateY: rotation }} data-testid="hero-ring-track">
        {/* Circular floor under the cards; it lies flat in the ring's 3D space and turns with it. */}
        <div className="ring-floor" aria-hidden="true" data-testid="hero-ring-floor">
          {categories.map((c, i) => (
            <span key={c.slug} className="ring-floor__dot" style={{ '--i': i } as React.CSSProperties} />
          ))}
        </div>
        {categories.map((c, i) => (
          <RingCard
            key={c.slug}
            category={c}
            index={i}
            rotation={rotation}
            px={spx}
            py={spy}
            hovering={hovering && !dragging && !reducedMotion}
            isActive={i === active}
          />
        ))}
      </motion.div>
      </motion.div>
    </div>
  )
}

interface RingCardProps {
  category: Category
  index: number
  rotation: MotionValue<number>
  px: MotionValue<number>
  py: MotionValue<number>
  hovering: boolean
  isActive: boolean
}

function RingCard({ category, index, rotation, px, py, hovering, isActive }: RingCardProps) {
  // How much this card faces the viewer: 1 = front, 0 = back.
  const facing = useTransform(rotation, (r) => (Math.cos(((index * STEP + r) * Math.PI) / 180) + 1) / 2)
  // Only the front card reads clearly; neighbours ~0.37, cards behind stay faintly visible at ~0.18 (team request).
  const opacity = useTransform(facing, (f) => 0.18 + 0.82 * Math.pow(f, 5))
  const brightness = useTransform(facing, (f) => `brightness(${0.6 + 0.4 * f})`)
  // Cursor-responsive parallax, strongest on the front card.
  const tiltY = useTransform([px, facing] as MotionValue<number>[], ([x, f]: number[]) => x * 9 * f)
  const tiltX = useTransform([py, facing] as MotionValue<number>[], ([y, f]: number[]) => -y * 7 * f)
  const shiftX = useTransform([px, facing] as MotionValue<number>[], ([x, f]: number[]) => x * 10 * f)
  const shiftY = useTransform([py, facing] as MotionValue<number>[], ([y, f]: number[]) => y * 8 * f)

  return (
    <motion.div
      className={`ring-card ${isActive ? 'is-active' : ''}`}
      style={{ '--i': index, opacity, filter: brightness } as unknown as React.CSSProperties}
      data-ring-index={index}
      aria-hidden={!isActive}
    >
      <motion.div
        className="ring-card__float"
        animate={
          hovering
            ? { y: [0, -10, 0], rotateZ: [0, -1.4, 1.1, -0.6, 0] }
            : { y: 0, rotateZ: 0 }
        }
        transition={{
          y: hovering
            ? { duration: 2.6 + (index % 3) * 0.35, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }
            : { type: 'spring', stiffness: 200, damping: 20 },
          rotateZ: hovering ? { duration: 0.9, ease: 'easeOut', delay: index * 0.05 } : { duration: 0.3 },
        }}
      >
        <motion.div
          className="ring-card__inner"
          style={{ rotateX: tiltX, rotateY: tiltY, x: shiftX, y: shiftY, '--accent': category.accent } as unknown as React.CSSProperties}
        >
          <div className="ring-card__glow" aria-hidden="true" />
          <ProductImage
            src={heroImages[category.slug]}
            alt={`${category.name} — featured device`}
            kind={category.heroKind}
            finish={category.heroFinish}
            accent={category.accent}
            className="ring-card__img"
            priority={index === 0}
          />
          <div className="ring-card__label">
            <span className="tabular">{category.number}</span>
            {category.name}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
