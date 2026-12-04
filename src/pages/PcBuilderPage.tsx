import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Check, Minus, Plus, RotateCcw, RotateCw, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { PcViewer } from '../components/PcBuilder/PcViewer'
import { formatPrice } from '../data/config'
import { buildAdjustments, partsForSlot, pcPartById, pcSlots, psuWatts, type PcPart, type PcSlot } from '../data/pcParts'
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
  const extras = usePcStore((s) => s.extras)
  const toggleExtra = usePcStore((s) => s.toggleExtra)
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
  const psu = psuWatts(parts.power)
  const loadPct = psu ? Math.round((draw / psu) * 100) : Math.min(100, Math.round((draw / 1000) * 100))
  const chosenExtras = buildAdjustments.filter((x) => extras.includes(x.id))
  const extrasTotal = chosenExtras.reduce((sum, x) => sum + x.price, 0)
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
    chosenExtras.forEach((x) => addToCart(x.id))
    showToast(`Build added: ${chosen.length} ${chosen.length === 1 ? 'part' : 'parts'} · ${formatPrice(total + extrasTotal)}`)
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
                    className={`pcb-slot ${slot === s.id ? 'is-active' : ''} ${p ? 'is-done' : ''}`}
                    aria-current={slot === s.id ? 'step' : undefined}
                    onClick={() => setSlot(s.id)}
                    data-testid={`pc-slot-${s.id}`}
                  >
                    <span className="pcb-slot__text">
                      <span className="pcb-slot__label">{s.label}</span>
                      <span className="pcb-slot__pick">{p ? p.name : 'Not selected'}</span>
                    </span>
                    {p ? (
                      <span className="pcb-slot__tick" aria-label="Selected" data-testid="pc-slot-tick">
                        <Check size={12} strokeWidth={3.5} />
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

            {/* 2 · Power use */}
            <div className="pcb__block" data-testid="pc-power">
              <div className="pcb__block-head">
                <h3>Power use</h3>
                <span className="tabular">
                  ~{draw}W{psu ? ` of ${psu}W` : ''}
                </span>
              </div>
              {chosen.some(({ id }) => parts[id]!.watts > 0) ? (
                <ul className="pcb__watts">
                  {chosen
                    .filter(({ id }) => parts[id]!.watts > 0)
                    .map(({ id, label }) => (
                      <li key={id}>
                        <span>{label}</span>
                        <span className="tabular">{parts[id]!.watts}W</span>
                      </li>
                    ))}
                </ul>
              ) : null}
              <p className="pcb__power-note" data-testid="pc-power-note">
                {draw === 0
                  ? 'Pick parts to see how much power your build draws.'
                  : psu
                    ? loadPct > 80
                      ? `Your parts draw about ${draw}W, which is ${loadPct}% of the ${psu}W power supply. That's tight, so a bigger supply is safer.`
                      : `Your parts draw about ${draw}W at full load, which is ${loadPct}% of the ${psu}W power supply. That leaves ${psu - draw}W spare.`
                    : `Your parts draw about ${draw}W at full load. Choose a power supply of at least ${Math.ceil((draw * 1.3) / 50) * 50}W.`}
              </p>
            </div>

            {/* 3 · Parts */}
            <div className="pcb__block">
              <div className="pcb__block-head">
                <h3>Parts</h3>
                <span>
                  {chosen.length}/{pcSlots.length}
                </span>
              </div>
              {chosen.length ? (
                <ul className="pcb__lines">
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
            </div>

            {/* 4 · Build adjustments */}
            <div className="pcb__block">
              <div className="pcb__block-head">
                <h3>Build adjustments</h3>
              </div>
              <ul className="pcb__extras">
                {buildAdjustments.map((x) => {
                  const on = extras.includes(x.id)
                  return (
                    <li key={x.id}>
                      <label className={`pcb__extra ${on ? 'is-on' : ''}`}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleExtra(x.id)}
                          data-testid="pc-extra"
                        />
                        <span className="pcb__extra-text">
                          <strong>{x.name}</strong>
                          <small>{x.spec}</small>
                        </span>
                        <span className="tabular">+{formatPrice(x.price)}</span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* 5 · Price */}
            <div className="pcb__block pcb__price">
              <div>
                <span>Parts</span>
                <span className="tabular">{formatPrice(total)}</span>
              </div>
              <div>
                <span>Adjustments</span>
                <span className="tabular">{formatPrice(extrasTotal)}</span>
              </div>
              <div className="pcb__price-total">
                <span>Total</span>
                <strong className="tabular" data-testid="pc-total">
                  {formatPrice(total + extrasTotal)}
                </strong>
              </div>
            </div>

            {/* 6 · Add to cart, 7 · Start again */}
            <button
              type="button"
              className="pcb__cta"
              onClick={addBuild}
              disabled={!chosen.length}
              data-testid="pc-add-bottom"
            >
              <ShoppingBag size={18} aria-hidden="true" /> Add to cart
            </button>
            <button
              type="button"
              className="pcb__restart"
              onClick={startAgain}
              data-testid="pc-restart"
            >
              <RotateCcw size={15} aria-hidden="true" /> Start again
            </button>
          </div>
        </div>
      </div>
      <p className="pcb__note">Demonstration catalogue: part names, prices and stock are sample data.</p>
    </section>
  )
}
