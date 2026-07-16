import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function Nav() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const onHome = pathname === '/'

  return (
    <header
      className={
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ' +
        (scrolled || !onHome
          ? 'border-b border-sand/10 bg-ink/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent')
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <svg viewBox="0 0 100 100" className="h-7 w-7" aria-hidden="true">
            <path
              d="M50 12 L61 39 L88 39 L66 57 L74 84 L50 68 L26 84 L34 57 L12 39 L39 39 Z"
              fill="none"
              stroke="#D6A73C"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="50" r="9" fill="none" stroke="#2C9B96" strokeWidth="5" />
          </svg>
          <span className="font-display text-lg italic text-sand sm:text-xl">
            Silk Road
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/#cities"
            className="link-underline text-sm font-medium text-sand/80 hover:text-sand"
          >
            {t('nav_cities')}
          </Link>
          <Link
            to="/#experiences"
            className="link-underline text-sm font-medium text-sand/80 hover:text-sand"
          >
            {t('nav_experiences')}
          </Link>
          <Link
            to="/#about"
            className="link-underline text-sm font-medium text-sand/80 hover:text-sand"
          >
            {t('nav_about')}
          </Link>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  )
}
