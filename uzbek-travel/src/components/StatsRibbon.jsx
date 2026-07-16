import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'

function CountUp({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!inView || !el) return
    if (reduce) {
      el.textContent = prefix + to + suffix
      return
    }
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = prefix + Math.round(v) + suffix
      },
    })
    return () => controls.stop()
  }, [inView, to, prefix, suffix, reduce])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

const STATS = [
  { to: 6, key: 'stats_cities' },
  { to: 2700, suffix: '+', key: 'stats_years' },
  { to: 4, key: 'stats_unesco' },
  { to: 20, prefix: '$', key: 'stats_budget' },
]

// Thin fact strip under the hero: numbers count up as they scroll into view.
export default function StatsRibbon() {
  const { t } = useLang()

  return (
    <section className="border-b border-sand/10 bg-ink-2/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-10 sm:px-8 md:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.key} className="relative flex flex-col items-center text-center">
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 border border-gold/40 md:block"
              />
            )}
            <span className="font-display text-4xl text-gold-soft sm:text-5xl">
              <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
            </span>
            <span className="eyebrow mt-3 px-2 text-sand-dim">{t(s.key)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
