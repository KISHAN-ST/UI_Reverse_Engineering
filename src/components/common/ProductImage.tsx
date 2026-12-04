import { useState } from 'react'
import type { DeviceKind } from '../../types'
import { DeviceArt } from './DeviceArt'

interface ProductImageProps {
  src?: string
  alt: string
  kind: DeviceKind
  finish: string
  accent?: string
  className?: string
  priority?: boolean
}

/** Shows mapped photography when available; otherwise (or on error) the SVG illustration. */
export function ProductImage({ src, alt, kind, finish, accent, className, priority }: ProductImageProps) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        style={{ objectFit: 'contain' }}
      />
    )
  }
  return <DeviceArt kind={kind} finish={finish} accent={accent} className={className} title={alt} />
}
