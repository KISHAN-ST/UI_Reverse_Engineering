import { motion, useMotionValue, useSpring } from 'framer-motion'
import { AlertTriangle, Check, Minus, Plus, RotateCw, ShoppingBag, ShoppingCart, Zap } from 'lucide-react'
import { useState } from 'react'
import { PcViewer } from '../components/PcBuilder/PcViewer'
import { formatPrice } from '../data/config'
import { checkBuild, partsForSlot, pcPartById, pcSlots, type PcPart, type PcSlot } from '../data/pcParts'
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
  const [openPct, setOpenPct] = useState(0)
  const explodeTarget = useMotionValue(0)
  const explode = useSpring(explodeTarget, { stiffness: 120, damping: 20 })

  const parts = Object.fromEntries(
    pcSlots.map(({ id }) => [id, pcPartById(build[id])]).filter(([, p]) => p),
  ) as Partial<Record<PcSlot, PcPart>>
  const chosen = pcSlots.filter(({ id }) => parts[id])
  const total = chosen.reduce((sum, { id }) => sum + (parts[id]?.price ?? 0), 0)
  const draw = chosen.reduce((sum, { id }) => sum + (parts[id]?.watts ?? 0), 0)
  const issues = checkBuild(parts)
  const flagged = new Set(issues.flatMap((x) => x.slots))
  const complete = chosen.length === pcSlots.length
  const canAdd = complete && issues.length === 0
  const options = partsForSlot(slot)
  const slotLabel = pcSlots.find((s) => s.id === slot)!.label

  const setZoomTo = (z: number) => {
    const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100))
    setZoom(next)
    scaleTarget.set(next)
  }

  const addBuild = () => {
    if (!canAdd) return
    chosen.forEach(({ id }) => addToCart(parts[id]!.id))
    showToast(`PC added: ${chosen.length} parts · ${formatPrice(total)}`)
    openCart()
  }

  const startAgain = () => {
    clear()
    setSlot('processor')
    setOpenPct(0)
    explodeTarget.set(0)
    setZoomTo(1)
    angleTarget.set(-22)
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
            {pcSlots.map((s) => {
              const p = parts[s.id]
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`pcb-slot ${slot === s.id ? 'is-active' : ''} ${p ? 'is-done' : ''} ${flagged.has(s.id) ? 'is-clash' : ''}`}
                    aria-invalid={flagged.has(s.id) || undefined}
                    aria-current={slot === s.id ? 'step' : undefined}
                    onClick={() => setSlot(s.id)}
                    data-testid={`pc-slot-${s.id}`}
                  >
                    <span className="pcb-slot__text">
                      <span className="pcb-slot__label">{s.label}</span>
                      <span className="pcb-slot__pick">{p ? p.name : 'Not selected'}</span>
                    </span>
                    {p ? (
                      <span
                        className="pcb-slot__tick"
                        aria-label={flagged.has(s.id) ? 'Selected, not compatible' : 'Selected'}
                        data-testid="pc-slot-tick"
                      >
                        {flagged.has(s.id) ? <span aria-hidden="true">!</span> : <Check size={12} strokeWidth={3.5} />}
                      </span>
                    ) : null}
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
            <PcViewer parts={parts} rotateY={rotateY} scale={scale} highlight={slot} explode={explode} />
            <div className="pcb__controls">
              <button
                type="button"
                className="pcb__add"
                onClick={addBuild}
                disabled={!canAdd}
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
            {/* 1 · Open up: exploded view of the case */}
            <div className="pcb__block">
              <label className="pcb__open" htmlFor="pc-open">
                <span>Open up</span>
                <span className="tabular">{openPct}%</span>
              </label>
              <input
                id="pc-open"
                type="range"
                min={0}
                max={100}
                value={openPct}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setOpenPct(v)
                  explodeTarget.set(v / 100)
                }}
                className="pcb__range"
                style={{ '--fill': `${openPct}%` } as React.CSSProperties}
                aria-describedby="pc-open-hint"
                data-testid="pc-open"
              />
              <p id="pc-open-hint" className="pcb__hint">
                Slide to pull the parts apart and see how your build fits together.
              </p>
            </div>

            {/* Compatibility caution */}
            {issues.length ? (
              <div className="pcb__caution" role="alert" data-testid="pc-caution">
                <AlertTriangle size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {issues.length === 1 ? 'Compatibility issue' : `${issues.length} compatibility issues`}
                  </strong>
                  <ul>
                    {issues.map((x) => (
                      <li key={x.title}>
                        <b>{x.title}.</b> {x.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            {/* Selected parts, one pill after another */}
            {chosen.length ? (
              <ul className="pcb__chips" aria-label="Selected parts" data-testid="pc-chips">
                {chosen.map(({ id }) => (
                  <li key={id} className={flagged.has(id) ? 'is-clash' : ''}>
                    {parts[id]!.name}
                  </li>
                ))}
              </ul>
            ) : null}

            <dl className="pcb__rows">
              <div data-testid="pc-power">
                <dt>
                  <Zap size={16} aria-hidden="true" /> Power
                </dt>
                <dd className="tabular">{draw} W</dd>
              </div>
              <div>
                <dt>
                  Parts{' '}
                  <span className="pcb__count">
                    {chosen.length}/{pcSlots.length}
                  </span>
                </dt>
                <dd className="tabular" data-testid="pc-parts-total">
                  {formatPrice(total)}
                </dd>
              </div>
              <div className="pcb__price-total">
                <dt>Price</dt>
                <dd className="tabular" data-testid="pc-total">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            {!complete ? <p className="pcb__need">Choose a part for every slot.</p> : null}

            <button
              type="button"
              className="pcb__cta"
              onClick={addBuild}
              disabled={!canAdd}
              data-testid="pc-add-bottom"
            >
              <ShoppingCart size={18} aria-hidden="true" /> Add PC to cart
            </button>
            <button type="button" className="pcb__restart" onClick={startAgain} data-testid="pc-restart">
              Start again
            </button>
          </div>
        </div>
      </div>
      <p className="pcb__note">Demonstration catalogue: part names, prices and stock are sample data.</p>
    </section>
  )
}
