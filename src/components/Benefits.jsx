import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { BENEFITS } from '../data/benefits'

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}

export default function Benefits() {
  const { t } = useTranslation()

  return (
    <section id="benefits" className="py-20 lg:py-28 bg-steel-50 border-t border-steel-200">
      <div className="container-industrial">
        <div className="max-w-2xl">
          <span className="label-eyebrow inline-flex items-center gap-2">
            <span className="w-6 h-px bg-trust-700" />
            {t('benefits.eyebrow')}
          </span>
          <h2 className="mt-4 text-3xl lg:text-4xl text-balance">{t('benefits.title')}</h2>
          <p className="mt-4 text-steel-600 leading-relaxed">{t('benefits.subtitle')}</p>
        </div>

        <motion.ul
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 lg:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-steel-200 border border-steel-200"
        >
          {BENEFITS.map((b) => {
            const Icon = Icons[b.icon] || Icons.Circle
            return (
              <motion.li
                key={b.id}
                variants={item}
                className="group bg-white p-7 lg:p-8 transition-colors duration-300 hover:bg-steel-900 hover:text-white"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="w-6 h-6 text-trust-700 transition-colors group-hover:text-trust-300"
                    strokeWidth={1.5}
                  />
                  <div className="text-right">
                    <div className="font-mono text-2xl tracking-tight transition-colors group-hover:text-white">
                      {b.metric}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-steel-500 transition-colors group-hover:text-steel-400">
                      {b.metricUnit}
                    </div>
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold transition-colors group-hover:text-white">
                  {t(`benefits.items.${b.id}.title`)}
                </h3>
                <p className="mt-2 text-sm text-steel-600 leading-relaxed transition-colors group-hover:text-steel-300">
                  {t(`benefits.items.${b.id}.description`)}
                </p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
