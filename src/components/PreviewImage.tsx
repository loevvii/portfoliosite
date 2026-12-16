import { useState } from 'react'
import { assetUrl } from '../lib/asset'

interface PreviewImageProps {
  src: string
  alt: string
  name: string
  className?: string
}

/**
 * Renders a project screenshot and falls back to a plain text placeholder
 * when the image is missing or fails to load.
 */
export function PreviewImage({ src, alt, name, className = '' }: PreviewImageProps) {
  const [failed, setFailed] = useState(false)
  const resolvedSrc = assetUrl(src)

  if (!resolvedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={`${name} preview placeholder`}
        className="flex h-full w-full items-center justify-center bg-panel px-4 text-center text-xs text-dim"
      >
        [ {name} — preview not available ]
      </div>
    )
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
