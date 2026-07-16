import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import { cities, experiences } from '../data/cities'
import ArchCard from '../components/ArchCard'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import StatsRibbon from '../components/StatsRibbon'
import SilkRoadMap from '../components/SilkRoadMap'
import ArchDivider from '../components/ArchDivider'

function Hero() {
  const { t, lang } = useLang()
  const reduce = useReducedMotion()
  const heroRef = useRef(null)

  // Parallax: background drifts slower than the foreground while scrolling.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const fgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 130])
  const fgOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
  }
  // Title words rise from behind an invisible line, one by one.
  const word = {
    hidden: { y: reduce ? 0 : '112%' },
    show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  }
  const fade = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  }

  const Words = ({ text, inner = '' }) =>
    text.split(' ').map((w, i) => (
      <span
        key={w + i}
        className="inline-block overflow-hidden pb-[0.12em] align-bottom"
      >
        <motion.span variants={word} className={'inline-block pr-[0.25em] ' + inner}>
          {w}
        </motion.span>
      </span>
    ))

  return (
    <section ref={heroRef} className="relative flex min-h-screen items-end overflow-hidden">
      {/* Background image: slow ambient zoom + scroll parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
        initial={{ scale: reduce ? 1 : 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: 'easeOut' }}
      >
        <img
          src="/images/website-bg.jpeg"
          alt=""
          fetchpriority="high"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Tonal overlays for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
      <div className="tile-texture absolute inset-0 opacity-[0.05]" />

      <motion.div
        style={{ y: fgY, opacity: fgOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pb-28"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            variants={stagger}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="max-w-3xl"
          >
            <motion.p variants={fade} className="eyebrow text-gold-soft">
              {t('hero_eyebrow')}
            </motion.p>

            <h1 className="mt-5 font-display text-5xl leading-[1.06] text-sand sm:text-7xl lg:text-8xl">
              <Words text={t('hero_title_1')} />
              <Words text={t('hero_title_2')} inner="italic text-gold-soft" />
            </h1>

            <motion.p
              variants={fade}
              className="mt-6 max-w-xl text-base leading-relaxed text-sand/85 sm:text-lg"
            >
              {t('hero_sub')}
            </motion.p>

            <motion.div variants={fade} className="mt-9">
              <a
                href="#cities"
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-soft focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {t('hero_cta')}
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* scroll hint */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="h-10 w-6 rounded-full border border-sand/30 p-1">
          <div className="mx-auto h-2 w-1 animate-floatSlow rounded-full bg-sand/60" />
        </div>
      </div>
    </section>
  )
}

function CitiesSection() {
  const { t } = useLang()
  return (
    <section id="cities" className="relative scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">{t('cities_eyebrow')}</p>
          <h2 className="mt-4 font-display text-4xl italic text-sand sm:text-5xl">
            {t('cities_title')}
          </h2>
          <p className="mt-4 text-sand-dim">{t('cities_sub')}</p>
          <div className="rule-gold mx-auto mt-8 w-24" />
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 lg:grid-cols-3">
          {cities.map((city, i) => (
            <ArchCard key={city.slug} city={city} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperiencesSection() {
  const { t, lang } = useLang()
  return (
    <section
      id="experiences"
      className="relative scroll-mt-24 overflow-hidden border-y border-sand/10 bg-ink-2/40 py-24 sm:py-32"
    >
      <div className="tile-texture tile-texture-drift absolute inset-0 opacity-[0.04]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-turquoise">{t('exp_eyebrow')}</p>
          <h2 className="mt-4 font-display text-4xl italic text-sand sm:text-5xl">
            {t('exp_title')}
          </h2>
          <p className="mt-4 text-sand-dim">{t('exp_sub')}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((exp, i) => (
            <Reveal key={exp.title.en} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <SmartImage
                    src={exp.src}
                    alt={exp.title[lang]}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-2xl italic text-sand">
                    {exp.title[lang]}
                  </h3>
                  <p className="mt-1 text-sm text-sand/70">{exp.note[lang]}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function PlanSection() {
  const { t } = useLang()
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-4 sm:pb-28">
      <div className="tile-texture tile-texture-drift absolute inset-0 opacity-[0.06]" />
      <div className="relative">
        <ArchDivider />
      </div>
      <div className="relative mx-auto mt-8 max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl italic text-sand sm:text-5xl">
            {t('plan_title')}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-sand-dim">
            {t('plan_sub')}
          </p>
          <a
            href="#cities"
            className="mt-9 inline-flex items-center gap-3 rounded-full border border-gold/50 px-7 py-3.5 text-sm font-semibold text-gold-soft transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            {t('hero_cta')} →
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  const { hash } = useLocation()

  // Support /#cities style anchor links coming from the nav / other routes.
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [hash])

  return (
    <>
      <Hero />
      <StatsRibbon />
      <SilkRoadMap />
      <CitiesSection />
      <ExperiencesSection />
      <PlanSection />
    </>
  )
}
