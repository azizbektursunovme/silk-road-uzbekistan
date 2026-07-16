import { useEffect, useRef, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import { getCity } from '../data/cities'
import CostTable from '../components/CostTable'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Lightbox from '../components/Lightbox'
import ArchDivider from '../components/ArchDivider'

function CityHero({ city }) {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '20%'])

  return (
    <section ref={heroRef} className="relative flex min-h-[82vh] items-end overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
        initial={{ scale: reduce ? 1 : 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'easeOut' }}
      >
        {city.cover ? (
          <img
            src={city.cover}
            alt={city.name[lang]}
            fetchpriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-black" />
        )}
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8">
        <Reveal>
          <Link
            to="/#cities"
            className="link-underline text-sm font-medium text-sand/70 hover:text-sand"
          >
            ← {t('back')}
          </Link>
        </Reveal>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow mt-6 text-gold-soft"
        >
          {city.badge[lang]}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-display text-6xl italic leading-none text-sand sm:text-7xl lg:text-8xl"
        >
          {city.name[lang]}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-4 font-display text-xl text-sand/80 sm:text-2xl"
        >
          {city.tagline[lang]}
        </motion.p>
      </div>
    </section>
  )
}

export default function City() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const city = getCity(slug)
  const [lbIndex, setLbIndex] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setLbIndex(null)
  }, [slug])

  if (!city) return <Navigate to="/" replace />

  return (
    <article>
      <CityHero city={city} />

      {/* History + Budget */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-gold">{t('section_history')}</p>
              <div className="rule-gold mt-4 w-16" />
              <p className="drop-cap mt-6 font-display text-2xl leading-relaxed text-sand sm:text-[1.7rem]">
                {city.history[lang]}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow text-gold">{t('section_budget')}</p>
              <div className="rule-gold mt-4 w-16" />
              <div className="mt-6">
                <CostTable dailyMin={city.dailyMin} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Hotels + Routes */}
      <section className="border-t border-sand/10 bg-ink-2/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            <Reveal>
              <p className="eyebrow text-turquoise">{t('section_hotels')}</p>
              <div className="rule-gold mt-4 w-16" />
              <ul className="mt-8 space-y-3">
                {city.hotels.map((h, i) => (
                  <li
                    key={h.name}
                    className="flex items-center justify-between rounded-xl border border-sand/10 bg-ink/50 px-5 py-4 transition-colors hover:border-gold/40"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-display text-lg text-gold-soft/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-sand">{h.name}</span>
                    </span>
                    <span className="text-right text-sm text-sand-dim">{h.note[lang]}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow text-turquoise">{t('section_routes')}</p>
              <div className="rule-gold mt-4 w-16" />
              <ul className="mt-8 space-y-6">
                {city.routes[lang].map((r, i) => (
                  <li key={i} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rotate-45 border border-gold bg-gold/20"
                    />
                    <span className="leading-relaxed text-sand/85">{r}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery — editorial grid: first image runs wide, click opens the lightbox */}
      {city.gallery.length > 0 && (
        <section className="bg-ink pb-20 pt-6 sm:pb-28">
          <ArchDivider />
          <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="eyebrow text-gold">{t('section_gallery')}</p>
              <div className="rule-gold mt-4 w-16" />
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {city.gallery.map((g, i) => (
                <Reveal
                  key={g.src}
                  delay={i * 0.08}
                  className={i === 0 ? 'sm:col-span-2' : ''}
                >
                  <figure className="group">
                    <motion.button
                      type="button"
                      layoutId={g.src}
                      onClick={() => setLbIndex(i)}
                      aria-label={g.caption[lang]}
                      className="block w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span
                        className={
                          'block w-full overflow-hidden ' +
                          (i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]')
                        }
                      >
                        <SmartImage
                          src={g.src}
                          alt={g.caption[lang]}
                          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                        />
                      </span>
                    </motion.button>
                    <figcaption className="mt-3 flex items-center gap-2 text-sm text-sand-dim">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 flex-shrink-0 rotate-45 border border-gold/60"
                      />
                      {g.caption[lang]}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>

          <Lightbox
            items={city.gallery}
            index={lbIndex}
            onClose={() => setLbIndex(null)}
            onIndex={setLbIndex}
          />
        </section>
      )}

      {/* Next-city footer nav */}
      <section className="border-t border-sand/10 bg-ink-2/40 py-16">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <Link
            to="/#cities"
            className="inline-flex items-center gap-3 rounded-full border border-gold/50 px-7 py-3.5 text-sm font-semibold text-gold-soft transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            ← {t('back')}
          </Link>
        </div>
      </section>
    </article>
  )
}
