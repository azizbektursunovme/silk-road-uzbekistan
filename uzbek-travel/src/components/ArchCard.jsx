import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import SmartImage from './SmartImage'

export default function ArchCard({ city, index = 0 }) {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const frameRef = useRef(null)

  // Cursor-follow 3D tilt: the arch leans gently toward the pointer.
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 160, damping: 18 })

  const onMouseMove = (e) => {
    if (reduce || !frameRef.current) return
    const rect = frameRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 9)
    rx.set(-py * 7)
  }
  const onMouseLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/shahar/${city.slug}`}
        className="group block focus:outline-none"
        aria-label={city.name[lang]}
      >
        <motion.div
          ref={frameRef}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          className="relative overflow-hidden rounded-t-[999px]"
        >
          {/* Arch-clipped image frame */}
          <div className="arch-clip relative aspect-[3/4] w-full bg-ink-2">
            {city.cover ? (
              <SmartImage
                src={city.cover}
                alt={city.name[lang]}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
            ) : (
              // Missing image → intentional black frame (to be replaced later)
              <div className="flex h-full w-full items-center justify-center bg-black">
                <span className="px-6 text-center text-xs text-sand-dim/60">
                  {t('coming_soon')}
                </span>
              </div>
            )}

            {/* Legibility gradient */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />

            {/* Gold ring on hover */}
            <div className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-gold/50 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Caption */}
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="eyebrow text-gold-soft/90">{city.tagline[lang]}</p>
              <h3 className="mt-1 font-display text-3xl italic text-sand">
                {city.name[lang]}
              </h3>
            </div>
          </div>
        </motion.div>

        <div className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-sand/70 transition-colors group-hover:text-gold">
          <span>{t('explore')}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
