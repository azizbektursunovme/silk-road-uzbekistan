import { motion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import { budgetFor, DAY_OPTIONS } from '../data/cities'

const nf = new Intl.NumberFormat('ru-RU') // groups thousands with spaces

export default function CostTable({ dailyMin }) {
  const { t } = useLang()

  const rows = DAY_OPTIONS.map((d) => ({ days: d, total: budgetFor(dailyMin, d) }))
  const max = rows[rows.length - 1].total

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/60">
        <div className="flex items-center justify-between border-b border-sand/10 px-5 py-3 text-xs">
          <span className="eyebrow text-sand-dim">{t('days_col')}</span>
          <span className="eyebrow text-sand-dim">{t('from_col')}</span>
        </div>

        <ul>
          {rows.map((row, i) => (
            <li
              key={row.days}
              className="relative flex items-center justify-between px-5 py-4"
            >
              {/* Animated proportional bar */}
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold/20 to-turquoise/5"
                initial={{ width: 0 }}
                whileInView={{ width: `${(row.total / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className="relative flex items-baseline gap-2">
                <span className="font-display text-2xl italic text-sand">{row.days}</span>
                <span className="text-sm text-sand-dim">{t('unit_day')}</span>
              </span>
              <span className="relative text-right">
                <span className="font-display text-xl text-gold-soft">
                  {nf.format(row.total)}
                </span>
                <span className="ml-1 text-sm text-sand-dim">{t('som')}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-sand-dim">
        ≈ {nf.format(dailyMin)} {t('som')} / {t('per_day')}. {t('section_budget_note')}
      </p>
    </div>
  )
}
