import type { Product } from '../types'

/**
 * PC Builder components — DEMONSTRATION data.
 * "Vertex" / "Corex" and the processor card layout come from the team's notes; every other
 * brand, model, spec, price and stock figure is invented for the demo (fictional brands).
 */
export type PcSlot =
  | 'processor'
  | 'motherboard'
  | 'memory'
  | 'graphics'
  | 'cooler'
  | 'power'
  | 'case'
  | 'storage'

export interface PcPart extends Product {
  /** 'extra' = optional build adjustment (service), not a component slot. */
  slot: PcSlot | 'extra'
  /** One-line spec shown under the name, e.g. "6 cores · Socket V7 · 65W". */
  spec: string
  /** Estimated draw (W) used for the PSU headroom hint. */
  watts: number
}

export const pcSlots: { id: PcSlot; label: string }[] = [
  { id: 'processor', label: 'Processor' },
  { id: 'motherboard', label: 'Motherboard' },
  { id: 'memory', label: 'Memory' },
  { id: 'graphics', label: 'Graphics card' },
  { id: 'cooler', label: 'Cooler' },
  { id: 'power', label: 'Power supply' },
  { id: 'case', label: 'Case' },
  { id: 'storage', label: 'Storage' },
]

let n = 0
const part = (slot: PcSlot | 'extra', brand: string, name: string, spec: string, price: number, stock: number, watts = 0): PcPart => ({
  id: `pc-${slot}-${++n}`,
  slug: `pc-${slot}-${n}`,
  slot,
  brand: brand.toUpperCase(),
  name,
  spec,
  watts,
  category: 'pc-parts',
  kind: 'pcpart',
  finish: '#2b2b33',
  price,
  rating: 4.5,
  reviews: 0,
  stock,
  tagline: spec,
  specs: [{ label: 'Spec', value: spec }],
  confirmed: false,
})

export const pcParts: PcPart[] = [
  part('processor', 'Vertex', 'Vertex V5 8600', '6 cores · Socket V7 · 65W', 18999, 60, 65),
  part('processor', 'Vertex', 'Vertex V7 8700X', '8 cores · Socket V7 · 105W', 31499, 42, 105),
  part('processor', 'Corex', 'Corex C5 7600', '6 cores · Socket C9 · 65W', 17499, 55, 65),
  part('processor', 'Corex', 'Corex C9 7950', '16 cores · Socket C9 · 170W', 54999, 18, 170),

  part('motherboard', 'Arcline', 'Arcline B760 Wave', 'ATX · Socket V7 · DDR5', 15999, 34, 40),
  part('motherboard', 'Arcline', 'Arcline Z790 Apex', 'ATX · Socket V7 · Wi-Fi 7', 32999, 12, 50),
  part('motherboard', 'Nimbus', 'Nimbus X670 Strata', 'ATX · Socket C9 · DDR5', 24999, 21, 45),
  part('motherboard', 'Nimbus', 'Nimbus B650 Mini', 'Mini-ITX · Socket C9', 17999, 16, 35),

  part('memory', 'Kestrel', 'Kestrel 16 GB DDR5', '2 × 8 GB · 5600 MT/s', 5499, 90, 8),
  part('memory', 'Kestrel', 'Kestrel 32 GB DDR5', '2 × 16 GB · 6000 MT/s', 9999, 70, 10),
  part('memory', 'Volt', 'Volt RGB 32 GB DDR5', '2 × 16 GB · 6400 MT/s', 11999, 44, 12),
  part('memory', 'Volt', 'Volt 64 GB DDR5', '2 × 32 GB · 6000 MT/s', 19999, 25, 16),

  part('graphics', 'Prism', 'Prism RX 7700', '12 GB · 245W', 42999, 22, 245),
  part('graphics', 'Prism', 'Prism RX 7900', '20 GB · 300W', 79999, 9, 300),
  part('graphics', 'Halo', 'Halo GT 4070', '12 GB · 200W', 56999, 15, 200),
  part('graphics', 'Halo', 'Halo GT 4090', '24 GB · 450W', 164999, 4, 450),

  part('cooler', 'Frostline', 'Frostline Tower 120', 'Air · 120 mm · 180W TDP', 3999, 80, 5),
  part('cooler', 'Frostline', 'Frostline Dual 140', 'Air · 2 × 140 mm · 250W TDP', 7499, 40, 8),
  part('cooler', 'Aero', 'Aero AIO 240', 'Liquid · 240 mm radiator', 9999, 31, 10),
  part('cooler', 'Aero', 'Aero AIO 360 RGB', 'Liquid · 360 mm radiator', 14999, 19, 12),

  part('power', 'Ampere', 'Ampere 650 Bronze', '650W · 80+ Bronze', 5999, 50),
  part('power', 'Ampere', 'Ampere 850 Gold', '850W · 80+ Gold · Modular', 10999, 36),
  part('power', 'Ironcore', 'Ironcore 1000 Gold', '1000W · 80+ Gold · ATX 3.0', 15999, 20),
  part('power', 'Ironcore', 'Ironcore 1200 Platinum', '1200W · 80+ Platinum', 23999, 8),

  part('case', 'Monolith', 'Monolith Air M', 'Mid tower · Mesh front', 6999, 45),
  part('case', 'Monolith', 'Monolith Glass XL', 'Full tower · Tempered glass', 12999, 23),
  part('case', 'Vanta', 'Vanta Cube', 'Mini-ITX · Compact', 7999, 17),
  part('case', 'Vanta', 'Vanta Panorama', 'Mid tower · Dual glass', 10999, 29),

  part('storage', 'Swift', 'Swift 1 TB NVMe', 'PCIe 4.0 · 7000 MB/s', 6499, 110, 6),
  part('storage', 'Swift', 'Swift 2 TB NVMe', 'PCIe 4.0 · 7300 MB/s', 11499, 64, 7),
  part('storage', 'Quanta', 'Quanta 2 TB NVMe', 'PCIe 5.0 · 10000 MB/s', 17999, 27, 9),
  part('storage', 'Quanta', 'Quanta 4 TB SATA SSD', 'SATA · 560 MB/s', 19999, 14, 5),
]

/**
 * Build adjustments — optional services added to a build (DEMONSTRATION data; the team's
 * notes name the section but not its contents).
 */
export const buildAdjustments: PcPart[] = [
  part('extra', 'nexora', 'Professional assembly & testing', 'Built, stress-tested and shipped assembled', 2499, 99),
  part('extra', 'nexora', 'Cable management & RGB tuning', 'Sleeved routing, synced lighting profile', 999, 99),
  part('extra', 'nexora', 'OS setup & driver install', 'Bring your own licence key', 499, 99),
  part('extra', 'nexora', 'Extended warranty · 3 years', 'Covers parts and labour', 3999, 99),
]
pcParts.push(...buildAdjustments)

export const partsForSlot = (slot: PcSlot) => pcParts.filter((p) => p.slot === slot)
export const pcPartById = (id: string | undefined) => pcParts.find((p) => p.id === id)

/** PSU rated wattage parsed from its spec ("850W · …"). */
export const psuWatts = (p: PcPart | undefined) => (p ? Number(/(\d+)W/.exec(p.spec)?.[1] ?? 0) : 0)

/** A clash between chosen parts, with the slots to outline in red. */
export interface BuildIssue {
  slots: PcSlot[]
  title: string
  detail: string
}

const socketOf = (p: PcPart | undefined) => /Socket (\w+)/.exec(p?.spec ?? '')?.[1]
const formOf = (p: PcPart | undefined) => /(Mini-ITX|ATX)/.exec(p?.spec ?? '')?.[1]
const coolerLimit = (p: PcPart | undefined) => Number(/(\d+)W TDP/.exec(p?.spec ?? '')?.[1] ?? 0)

/**
 * Compatibility rules for the demo catalogue, read from each part's spec line:
 * processor ↔ motherboard socket, motherboard ↔ case size, air-cooler rating ↔ processor
 * draw, and power-supply headroom (at least 20% above the estimated draw).
 */
export function checkBuild(parts: Partial<Record<PcSlot, PcPart>>): BuildIssue[] {
  const issues: BuildIssue[] = []
  const { processor: cpu, motherboard: board, cooler, power, case: box } = parts

  const cpuSocket = socketOf(cpu)
  const boardSocket = socketOf(board)
  if (cpu && board && cpuSocket && boardSocket && cpuSocket !== boardSocket) {
    issues.push({
      slots: ['processor', 'motherboard'],
      title: 'Processor and motherboard don’t fit',
      detail: `${cpu.name} uses Socket ${cpuSocket}, but ${board.name} has Socket ${boardSocket}. Pick a board with Socket ${cpuSocket}.`,
    })
  }

  if (board && box && formOf(board) === 'ATX' && /Mini-ITX/.test(box.spec)) {
    issues.push({
      slots: ['motherboard', 'case'],
      title: 'Motherboard is too big for the case',
      detail: `${board.name} is an ATX board; ${box.name} only takes Mini-ITX. Choose a mid or full tower.`,
    })
  }

  const limit = coolerLimit(cooler)
  if (cpu && cooler && limit && cpu.watts > limit) {
    issues.push({
      slots: ['processor', 'cooler'],
      title: 'Cooler can’t keep up',
      detail: `${cpu.name} draws up to ${cpu.watts}W; ${cooler.name} is rated for ${limit}W. Pick a stronger cooler.`,
    })
  }

  const draw = Object.values(parts).reduce((sum, p) => sum + (p?.watts ?? 0), 0)
  const rated = psuWatts(power)
  if (power && rated && draw * 1.2 > rated) {
    issues.push({
      slots: ['power', 'graphics'],
      title: 'Power supply is too small',
      detail: `Your parts draw about ${draw}W; ${power.name} gives ${rated}W. Choose at least ${Math.ceil((draw * 1.2) / 50) * 50}W.`,
    })
  }

  return issues
}
