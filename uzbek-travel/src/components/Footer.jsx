import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import { cities } from '../data/cities'

const AUTHOR = {
  name: 'Azizbek Tursunov',
  site: 'https://azizbektursunov.uz',
  email: 'azizbektursunov.me@gmail.com',
  telegram: 'https://t.me/AzizbekTursunovv',
  instagram: 'https://www.instagram.com/azizbek___tursunov',
}

// Deterministic pseudo-random in [0, 1) so the star field is stable
// across re-renders.
const rand = (seed) => {
  const x = Math.sin(seed * 999) * 10000
  return x - Math.floor(x)
}

export default function Footer() {
  const { t, lang } = useLang()
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR.email)
    } catch {
      // Clipboard API unavailable (e.g. non-secure context) — fall back silently.
      const ta = document.createElement('textarea')
      ta.value = AUTHOR.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 2000)
  }

  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: rand(i + 1) * 100,
        top: rand(i + 101) * 100,
        size: 1 + Math.round(rand(i + 201) * 1.5),
        delay: rand(i + 301) * 6,
        dur: 2.8 + rand(i + 401) * 4,
      })),
    []
  )

  return (
    <footer
      id="about"
      className="relative overflow-hidden border-t border-sand/10 bg-gradient-to-b from-ink to-[#050b13]"
    >
      {/* Desert night sky: twinkling stars and a crescent moon */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((s, i) => (
          <span
            key={i}
            className="star absolute rounded-full bg-sand"
            style={{
              left: s.left + '%',
              top: s.top + '%',
              width: s.size,
              height: s.size,
              '--star-delay': s.delay + 's',
              '--star-dur': s.dur + 's',
            }}
          />
        ))}
        <svg viewBox="0 0 64 64" className="absolute right-[8%] top-8 h-10 w-10 opacity-70">
          <circle cx="32" cy="32" r="14" fill="#E7C976" />
          <circle cx="38" cy="28" r="14" fill="#0A1622" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 100 100" className="h-6 w-6" aria-hidden="true">
                <path
                  d="M50 12 L61 39 L88 39 L66 57 L74 84 L50 68 L26 84 L34 57 L12 39 L39 39 Z"
                  fill="none"
                  stroke="#D6A73C"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-lg italic text-sand">Silk Road</span>
            </div>
            <p className="mt-4 font-display text-2xl italic leading-snug text-sand">
              {t('footer_tag')}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sand-dim">
              {t('plan_sub')}
            </p>
          </div>

          <div>
            <p className="eyebrow text-gold">{t('nav_cities')}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/shahar/${c.slug}`}
                    className="link-underline text-sm text-sand/80 hover:text-sand"
                  >
                    {c.name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rule-gold mt-12" />

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-sand-dim">{t('footer_rights')}</p>

          {/* Quiet designer credit: portfolio link + copy-to-clipboard email + socials */}
          <div className="flex items-center gap-4 text-xs text-sand-dim/80">
            <a
              href={AUTHOR.site}
              target="_blank"
              rel="noreferrer"
              className="link-underline transition-colors hover:text-gold-soft"
            >
              {t('credit_label')} — {AUTHOR.name}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              title={AUTHOR.email}
              aria-label={AUTHOR.email}
              className="flex items-center gap-1.5 text-sand-dim/80 transition-colors hover:text-gold-soft"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              {copied && <span className="text-gold-soft">{t('copied')}</span>}
            </button>

            <a
              href={AUTHOR.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="text-sand-dim/80 transition-colors hover:text-gold-soft"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21.5 4.5L2.8 11.7c-.8.3-.8 1.4.1 1.6l4.6 1.4 1.7 5.2c.3.8 1.3 1 1.8.3l2.4-3 4.6 3.4c.7.5 1.7.1 1.9-.8l2.6-13.9c.2-1-.7-1.8-1.6-1.4z" />
                <path d="M9.2 14.7l9.1-8.4" />
              </svg>
            </a>

            <a
              href={AUTHOR.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-sand-dim/80 transition-colors hover:text-gold-soft"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
