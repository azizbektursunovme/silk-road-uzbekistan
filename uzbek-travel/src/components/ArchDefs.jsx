// Global SVG defs. Rendered once in App so `clip-path: url(#archClip)` works
// anywhere. objectBoundingBox coordinates make the arch scale to any frame.
export default function ArchDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: 'absolute', pointerEvents: 'none' }}
    >
      <defs>
        <clipPath id="archClip" clipPathUnits="objectBoundingBox">
          <path
            d="M0,1
               L0,0.36
               C0,0.14 0.30,0.04 0.5,0
               C0.70,0.04 1,0.14 1,0.36
               L1,1
               Z"
          />
        </clipPath>
      </defs>
    </svg>
  )
}
