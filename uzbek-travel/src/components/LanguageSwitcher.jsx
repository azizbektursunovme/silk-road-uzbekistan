import { LANGS, useLang } from '../i18n/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang()

  return (
    <div className="inline-flex items-center rounded-full border border-sand/20 bg-ink/40 p-1 backdrop-blur-sm">
      {LANGS.map((l) => {
        const active = l.code === lang
        return (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            aria-label={l.code}
            className={
              'rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ' +
              (active
                ? 'bg-gold text-ink'
                : 'text-sand/70 hover:text-sand')
            }
          >
            {l.label}
          </button>
        )
      })}
    </div>
  )
}
