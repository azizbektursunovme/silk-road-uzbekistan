import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'

// Fullscreen gallery viewer. The image "flies" out of its grid cell via a
// shared layoutId. Esc closes, arrow keys navigate.
export default function Lightbox({ items, index, onClose, onIndex }) {
  const { t, lang } = useLang()
  const item = index !== null ? items[index] : null

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, items.length, onClose, onIndex])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-10"
        >
          <motion.figure
            layoutId={item.src}
            onClick={(e) => e.stopPropagation()}
            className="relative w-auto max-w-5xl overflow-hidden rounded-2xl border border-sand/10 bg-ink-2"
          >
            <img
              src={item.src}
              alt={item.caption[lang]}
              className="block max-h-[75vh] w-auto max-w-full object-contain"
            />
            <figcaption className="flex items-center justify-between gap-6 border-t border-sand/10 px-5 py-3">
              <span className="text-sm text-sand-dim">{item.caption[lang]}</span>
              <span className="font-display text-sm italic text-gold-soft">
                {index + 1} / {items.length}
              </span>
            </figcaption>
          </motion.figure>

          <button
            type="button"
            aria-label={t('lb_close')}
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-sand/25 bg-ink/60 text-xl text-sand transition-colors hover:border-gold hover:text-gold"
          >
            ×
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label={t('lb_prev')}
                onClick={(e) => {
                  e.stopPropagation()
                  onIndex((index - 1 + items.length) % items.length)
                }}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand/25 bg-ink/60 text-sand transition-colors hover:border-gold hover:text-gold sm:left-6"
              >
                ←
              </button>
              <button
                type="button"
                aria-label={t('lb_next')}
                onClick={(e) => {
                  e.stopPropagation()
                  onIndex((index + 1) % items.length)
                }}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand/25 bg-ink/60 text-sand transition-colors hover:border-gold hover:text-gold sm:right-6"
              >
                →
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
