import { useState } from 'react'

// Image with a shimmer skeleton that fades out once the file has loaded.
// `eager` marks above-the-fold images (no lazy loading, high fetch priority).
export default function SmartImage({ src, alt = '', className = '', eager = false, ...rest }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <span className="relative block h-full w-full">
      <img
        src={src}
        alt={alt}
        loading={eager ? undefined : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          // Cached images can finish before onLoad is attached.
          if (el && el.complete && el.naturalWidth > 0) setLoaded(true)
        }}
        className={className}
        {...rest}
      />
      <span
        aria-hidden="true"
        className={
          'img-shimmer absolute inset-0 transition-opacity duration-700 ' +
          (loaded ? 'pointer-events-none opacity-0' : 'opacity-100')
        }
      />
    </span>
  )
}
