import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Check, Minus, Plus, RotateCw, ShoppingBag, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { PcViewer } from '../components/PcBuilder/PcViewer'
import { formatPrice } from '../data/config'
import { partsForSlot, pcPartById, pcSlots, psuWatts, type PcPart, type PcSlot } from '../data/pcParts'
import { usePcStore } from '../store/usePcStore'
import { useShopStore } from '../store/useShopStore'
import { useUiStore } from '../store/useUiStore'
import '../components/PcBuilder/PcBuilder.css'

const ZOOM_MIN = 0.7
const ZOOM_MAX = 1.5
const ZOOM_STEP = 0.15
const ROTATE_STEP = 45

export function PcBuilderPage() {
  const [slot, setSlot] = useState<PcSlot>('processor')
  const build = usePcStore((s) => s.build)
  const choose = usePcStore((s) => s.choose)
  const clear = usePcStore((s) => s.clear)
  const addToCart = useShopStore((s) => s.addToCart)
  const showToast = useUiStore((s) => s.showToast)
  const openCart = useUiStore((s) => s.openCart)

  const [zoom, setZoom] = useState(1)
  const angleTarget = useMotionValue(-22)
  const rotateY = useSpring(angleTarget, { stiffness: 90, damping: 18 })
  const scaleTarget = useMotionValue(1)
  const scale = useSpring(scaleTarget, { stiffness: 160, damping: 22 })

  const parts = Object.fromEntries(
    pcSlots.map(({ id }) => [id, pcPartById(build[id])]).filter(([, p]) => p),
  ) as Partial<Record<PcSlot, PcPart>>
  const chosen = pcSlots.filter(({ id }) => parts[id])
  const total = chosen.reduce((sum, { id }) => sum + (parts[id]?.price ?? 0), 0)
  const draw = chosen.reduce((sum, { id }) => sum + (parts[id]?.watts ?? 0), 0)
  const psu = psuWatts(parts.power)
  const options = partsForSlot(slot)
  const slotLabel = pcSlots.find((s) => s.id === slot)!.label

  const setZoomTo = (z: number) => {
    const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100))
    setZoom(next)
    scaleTarget.set(next)
  }

  const addBuild = () => {
    if (!chosen.length) return
    chosen.forEach(({ id }) => addToCart(parts[id]!.id))
    showToast(`Build added: ${chosen.length} ${chosen.length === 1 ? 'part' : 'parts'} · ${formatPrice(total)}`)
    openCart()
  }

  const pick = (p: PcPart) => {
    choose(slot, p.id)
    // Move on to the next empty slot after a fresh pick.
    if (build[slot] !== p.id) {
      const next = pcSlots.find(({ id }) => id !== slot && !build[id])
      if (next) window.setTimeout(() => setSlot(next.id), 350)
    }
  }

  return (
    <section className="page pcb container container--wide" data-testid="pc-builder">
      <span className="eyebrow">Custom PC</span>
      <h1 className="page-title pcb__title">Build your PC</h1>

      <div className="pcb__grid">
        {/* ── Left: component categories ── */}
        <nav className="pcb__slots" aria-label="Components">
          <ol>
            {pcSlots.map((s, i) => {
              const p = parts[s.id]
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`pcb-slot ${slot === s.id ? 'is-active' : ''} ${p ? 'is-done' : ''}`}
                    aria-current={slot === s.id ? 'step' : undefined}
                    onClick={() => setSlot(s.id)}
                    data-testid={`pc-slot-${s.id}`}
                  >
                    <span className="pcb-slot__num" aria-hidden="true">
                      {p ? <Check size={14} strokeWidth={3} /> : String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="pcb-slot__text">
                      <span className="pcb-slot__label">{s.label}</span>
                      <span className="pcb-slot__pick">{p ? p.name : 'Not selected'}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        {/* ── Middle: options for the chosen category ── */}
        <div className="pcb__options">
          <div className="pcb__options-head">
            <h2>Choose a {slotLabel.toLowerCase()}</h2>
            <span>{options.length} options</span>
          </div>
          <motion.ul
            key={slot}
            className="pcb__cards"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            data-testid="pc-options"
          >
            {options.map((p) => {
              const selected = build[slot] === p.id
              return (
                <motion.li
                  key={p.id}
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    className={`pc-card ${selected ? 'is-selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => pick(p)}
                    data-testid="pc-card"
                  >
                    <span className="pc-card__brand">{p.brand}</span>
                    <span className="pc-card__name">{p.name}</span>
                    <span className="pc-card__spec">{p.spec}</span>
                    <span className="pc-card__foot">
                      <strong className="tabular">{formatPrice(p.price)}</strong>
                      <span className={`pc-card__stock ${p.stock <= 10 ? 'is-low' : ''}`}>{p.stock} left</span>
                    </span>
                    {selected ? (
                      <span className="pc-card__check" aria-hidden="true">
                        <Check size={14} strokeWidth={3} />
                      </span>
                    ) : null}
                  </button>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>

        {/* ── Right: 3D viewer + controls, summary below ── */}
        <div className="pcb__right">
          <div className="pcb__viewer" data-testid="pc-viewer">
            <PcViewer parts={parts} rotateY={rotateY} scale={scale} highlight={slot} />
            <div className="pcb__controls">
              <button
                type="button"
                className="pcb__add"
                onClick={addBuild}
                disabled={!chosen.length}
                data-testid="pc-add"
              >
                <ShoppingBag size={16} aria-hidden="true" />
                Add to cart
              </button>
              <button
                type="button"
                className="pcb__ctl"
                aria-label="Zoom in"
                onClick={() => setZoomTo(zoom + ZOOM_STEP)}
                disabled={zoom >= ZOOM_MAX}
                data-testid="pc-zoom-in"
              >
                <Plus size={18} />
              </button>
              <button
                type="button"
                className="pcb__ctl"
                aria-label="Zoom out"
                onClick={() => setZoomTo(zoom - ZOOM_STEP)}
                disabled={zoom <= ZOOM_MIN}
                data-testid="pc-zoom-out"
              >
                <Minus size={18} />
              </button>
              <button
                type="button"
                className="pcb__ctl"
                aria-label="Rotate"
                onClick={() => angleTarget.set(angleTarget.get() + ROTATE_STEP)}
                data-testid="pc-rotate"
              >
                <RotateCw size={18} />
              </button>
            </div>
            <span className="pcb__zoom tabular">{Math.round(zoom * 100)}%</span>
          </div>

          <div className="pcb__summary" data-testid="pc-summary">
            <div className="pcb__summary-head">
              <h2>Your build</h2>
              {chosen.length ? (
                <button type="button" className="pcb__reset" onClick={() => clear()}>
                  <Trash2 size={14} aria-hidden="true" /> Reset
                </button>
              ) : null}
            </div>
            {chosen.length ? (
              <ul>
                {chosen.map(({ id, label }) => (
                  <li key={id}>
                    <span>{label}</span>
                    <span className="pcb__summary-name">{parts[id]!.name}</span>
                    <span className="tabular">{formatPrice(parts[id]!.price)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pcb__empty">Pick a component to start your build.</p>
            )}
            <div className="pcb__total">
              <span>
                {chosen.length}/{pcSlots.length} parts
                {draw ? (
                  <em className={psu && draw > psu * 0.8 ? 'is-warn' : ''}>
                    · ~{draw}W draw{psu ? ` / ${psu}W PSU` : ''}
                  </em>
                ) : null}
              </span>
              <strong className="tabular" data-testid="pc-total">
                {formatPrice(total)}
              </strong>
            </div>
          </div>
        </div>
      </div>
      <p className="pcb__note">Demonstration catalogue: part names, prices and stock are sample data.</p>
    </section>
  )
}
