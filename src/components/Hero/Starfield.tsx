import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  depth: number
  phase: number
  speed: number
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

/**
 * Animated "universe" backdrop for the hero: twinkling stars drifting slowly at three
 * depths (parallax with the cursor) plus the occasional shooting star. Canvas + rAF;
 * pauses off-screen / in background tabs; draws a still frame for reduced motion.
 */
export function Starfield({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let dpr = 1
    let stars: Star[] = []
    const meteors: Meteor[] = []
    let raf = 0
    let visible = true
    let last = performance.now()
    let nextMeteor = last + 2500
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const seed = () => {
      const count = Math.round(Math.min(420, (w * h) / 4200))
      stars = Array.from({ length: count }, () => {
        const depth = Math.random() < 0.6 ? 1 : Math.random() < 0.7 ? 2 : 3
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: depth === 3 ? 1.1 + Math.random() * 0.9 : depth === 2 ? 0.7 + Math.random() * 0.6 : 0.35 + Math.random() * 0.45,
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.6,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (reducedMotion) draw(0, 0)
    }

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h)
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      for (const s of stars) {
        // Slow drift, faster for nearer stars; wrap around the edges.
        s.x -= s.depth * 0.006 * dt
        s.y -= s.depth * 0.002 * dt
        if (s.x < -4) s.x += w + 8
        if (s.y < -4) s.y += h + 8
        const twinkle = reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(s.phase + (t / 1000) * s.speed)
        const px = s.x + mouse.x * s.depth * 6
        const py = s.y + mouse.y * s.depth * 6
        ctx.globalAlpha = Math.max(0.08, twinkle) * (0.45 + s.depth * 0.18)
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(px, py, s.r, 0, Math.PI * 2)
        ctx.fill()
        if (s.depth === 3 && twinkle > 0.92) {
          // Brightest stars flare with a small cross glint.
          ctx.globalAlpha = (twinkle - 0.92) * 6
          ctx.fillRect(px - s.r * 4, py - 0.35, s.r * 8, 0.7)
          ctx.fillRect(px - 0.35, py - s.r * 4, 0.7, s.r * 8)
        }
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i]
        m.x += m.vx * dt
        m.y += m.vy * dt
        m.life -= dt
        const tail = 140
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail)
        const a = Math.max(0, Math.min(1, m.life / 300))
        grad.addColorStop(0, `rgba(255,255,255,${0.9 * a})`)
        grad.addColorStop(1, 'rgba(196,166,255,0)')
        ctx.globalAlpha = 1
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail)
        ctx.stroke()
        if (m.life <= 0) meteors.splice(i, 1)
      }
      ctx.globalAlpha = 1
    }

    const loop = (t: number) => {
      const dt = Math.min(48, t - last)
      last = t
      if (t > nextMeteor) {
        meteors.push({ x: w * (0.3 + Math.random() * 0.7), y: h * Math.random() * 0.45, vx: -0.55, vy: 0.22, life: 900 })
        nextMeteor = t + 3500 + Math.random() * 5000
      }
      draw(t, dt)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (reducedMotion || raf || !visible || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    resize()
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="hero__stars" aria-hidden="true" data-testid="hero-stars" />
}
