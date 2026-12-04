import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin purple line at the top of the viewport showing how much of the page has been read. */
export default function ScrollProgress({ visible }: { visible: boolean }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })
  return (
    <motion.div
      className={`scroll-progress ${visible ? 'is-visible' : ''}`}
      style={{ scaleX }}
      role="progressbar"
      aria-label="Page scroll progress"
      aria-hidden={!visible}
      data-testid="scroll-progress"
    />
  )
}
