import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import './CustomCursor.css'

/** Anything that opens a product or department shows the "Explore" bubble. */
const EXPLORE_SELECTOR = '.product-card, .spot-card, .dept-card, .shop-menu__cover, [data-cursor="explore"]'

/**
 * Purple ring with a purple dot inside (team request). Over an explorable product it grows
 * into a large circle reading "Explore". Mouse/trackpad only; touch devices keep the default.
 */
export function CustomCursor() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )
  const [visible, setVisible] = useState(false)
  const [explore, setExplore] = useState(false)
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const el = e.target instanceof Element ? e.target : null
      setExplore(Boolean(el?.closest(EXPLORE_SELECTOR)) && !el?.closest('button'))
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const state = `${visible ? 'is-visible' : ''} ${explore ? 'is-explore' : ''} ${pressed ? 'is-pressed' : ''}`
  return (
    <div className={`cursor ${state}`} aria-hidden="true" data-testid="custom-cursor">
      <motion.div className="cursor__ring" style={{ x: ringX, y: ringY }}>
        <span className="cursor__label">Explore</span>
      </motion.div>
      <motion.div className="cursor__dot" style={{ x, y }} />
    </div>
  )
}
