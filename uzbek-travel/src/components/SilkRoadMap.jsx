import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import { getCity } from '../data/cities'
import Reveal from './Reveal'

// Stylized Uzbekistan silhouette (decorative, not survey-accurate).
const OUTLINE =
  'M4,46 L138,7 L268,84 L444,140 L515,183 L530,240 L663,228 L783,224 ' +
  'L800,297 L897,320 L821,373 L697,358 L660,397 L650,488 L619,553 ' +
  'L556,540 L447,442 L322,371 L213,293 L57,286 L4,285 Z'

// The caravan trail, west to east: Khiva → Bukhara → Shahrisabz →
// Samarkand → Tashkent → Kokand.
const ROUTE =
  'M228,278 C300,296 372,336 440,384 C495,424 546,443 571,432 ' +
  'C585,426 580,406 574,392 C592,348 642,308 693,283 C728,266 762,302 781,334'

const STOPS = [
  { slug: 'xiva', x: 228, y: 278, label: 'top', no: '01' },
  { slug: 'buxoro', x: 440, y: 384, label: 'bottom', no: '02' },
  { slug: 'shahrisabz', x: 571, y: 432, label: 'bottom', no: '03' },
  { slug: 'samarqand', x: 574, y: 392, label: 'right', no: '04' },
  { slug: 'toshkent', x: 693, y: 283, label: 'top', no: '05' },
  { slug: 'qoqon', x: 781, y: 334, label: 'bottom', no: '06' },
]

const LABEL_POS = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  right: 'left-full top-1/2 ml-3 -translate-y-1/2',
  left: 'right-full top-1/2 mr-3 -translate-y-1/2',
}

export default function SilkRoadMap() {
  const { t, lang } = useLang()
  const reduce = useReducedMotion()
  const mapRef = useRef(null)

  // The gold route line draws itself as the map scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: mapRef,
    offset: ['start 0.9', 'end 0.75'],
  })
  const drawn = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <section className="relative overflow-hidden border-b border-sand/10 bg-ink py-24 sm:py-28">
      <div className="tile-texture tile-texture-drift absolute inset-0 opacity-[0.04]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">{t('map_eyebrow')}</p>
          <h2 className="mt-4 font-display text-4xl italic text-sand sm:text-5xl">
            {t('map_title')}
          </h2>
          <p className="mt-4 text-sand-dim">{t('map_sub')}</p>
          <div className="rule-gold mx-auto mt-8 w-24" />
        </Reveal>

        <div className="mt-14 overflow-x-auto pb-4">
          <div ref={mapRef} className="relative mx-auto min-w-[680px] max-w-4xl">
            <svg viewBox="0 0 900 560" className="block h-auto w-full" role="img" aria-label={t('map_title')}>
              {/* Country silhouette */}
              <path
                d={OUTLINE}
                fill="rgba(16,38,54,0.5)"
                stroke="rgba(239,227,200,0.18)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Ghost continuation of the Silk Road beyond the borders */}
              <path
                d="M-20,300 C60,290 150,282 228,278"
                fill="none"
                stroke="rgba(239,227,200,0.15)"
                strokeWidth="1.5"
                strokeDasharray="2 8"
                strokeLinecap="round"
              />
              <path
                d="M781,334 C830,346 880,342 920,330"
                fill="none"
                stroke="rgba(239,227,200,0.15)"
                strokeWidth="1.5"
                strokeDasharray="2 8"
                strokeLinecap="round"
              />

              {/* Faint dotted underlay of the whole trail */}
              <path
                d={ROUTE}
                fill="none"
                stroke="rgba(214,167,60,0.2)"
                strokeWidth="2"
                strokeDasharray="1 7"
                strokeLinecap="round"
              />

              {/* Gold line drawn on scroll */}
              <motion.path
                d={ROUTE}
                fill="none"
                stroke="#D6A73C"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: reduce ? 1 : drawn }}
              />

              {/* A lone caravan spark forever walking the trail */}
              {!reduce && (
                <>
                  <circle r="9" fill="#E7C976" opacity="0.18">
                    <animateMotion dur="16s" repeatCount="indefinite" path={ROUTE} />
                  </circle>
                  <circle r="3.5" fill="#E7C976">
                    <animateMotion dur="16s" repeatCount="indefinite" path={ROUTE} />
                  </circle>
                </>
              )}

              {/* Compass rose */}
              <g transform="translate(84,468)" opacity="0.5">
                <circle r="24" fill="none" stroke="#D6A73C" />
                <path d="M0,-34 L6,0 L0,34 L-6,0 Z" fill="#D6A73C" />
                <path d="M-34,0 L0,-6 L34,0 L0,6 Z" fill="none" stroke="#D6A73C" />
                <text
                  y="-42"
                  textAnchor="middle"
                  fill="#EFE3C8"
                  fontSize="12"
                  fontFamily="Manrope, sans-serif"
                >
                  N
                </text>
              </g>
            </svg>

            {/* Clickable city nodes overlaid on the map */}
            {STOPS.map((s) => {
              const city = getCity(s.slug)
              if (!city) return null
              return (
                <Link
                  key={s.slug}
                  to={`/shahar/${s.slug}`}
                  aria-label={city.name[lang]}
                  className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  style={{
                    left: `${(s.x / 900) * 100}%`,
                    top: `${(s.y / 560) * 100}%`,
                  }}
                >
                  <span className="relative block h-3.5 w-3.5">
                    {!reduce && (
                      <span aria-hidden="true" className="node-pulse absolute inset-0 border border-gold/70" />
                    )}
                    <span className="absolute inset-0 rotate-45 border border-gold bg-ink transition-colors duration-300 group-hover:bg-gold group-focus-visible:bg-gold" />
                  </span>

                  <span className={'absolute whitespace-nowrap ' + LABEL_POS[s.label]}>
                    <span className="mr-1.5 align-middle text-[0.6rem] font-semibold tracking-[0.2em] text-gold/80">
                      {s.no}
                    </span>
                    <span className="align-middle font-display text-sm italic text-sand transition-colors duration-300 group-hover:text-gold-soft sm:text-base">
                      {city.name[lang]}
                    </span>
                  </span>

                  {/* Postcard that rises on hover (desktop only) */}
                  {city.cover && (
                    <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-4 hidden w-44 -translate-x-1/2 overflow-hidden rounded-xl border border-gold/30 bg-ink-2 opacity-0 shadow-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-100 lg:block">
                      <img src={city.cover} alt="" loading="lazy" className="h-24 w-full object-cover" />
                      <span className="block p-3 text-left">
                        <span className="block font-display text-sm italic text-sand">
                          {city.name[lang]}
                        </span>
                        <span className="mt-0.5 block text-xs text-sand-dim">
                          {city.tagline[lang]}
                        </span>
                      </span>
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
