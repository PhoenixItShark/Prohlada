import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Download } from 'lucide-react'
import { PRODUCTS } from '../data/products'

const ICON_MAP = {
  Refrigerator: Icons.Refrigerator,
  Snowflake: Icons.Snowflake,
  ThermometerSnowflake: Icons.ThermometerSnowflake,
  Warehouse: Icons.Warehouse,
}

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const card = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function Products() {
  const { t } = useTranslation()

  return (
    <section id="products" className="py-20 lg:py-28 bg-white border-t border-steel-200">
      <div className="container-industrial">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <span className="label-eyebrow inline-flex items-center gap-2">
              <span className="w-6 h-px bg-trust-700" />
              {t('products.eyebrow')}
            </span>
            <h2 className="mt-4 text-3xl lg:text-4xl text-balance">{t('products.title')}</h2>
            <p className="mt-4 text-steel-600 leading-relaxed">{t('products.subtitle')}</p>
          </div>
          <a href="#" className="btn-ghost self-start lg:self-end">
            <Download className="w-4 h-4" strokeWidth={1.5} />
            {t('products.viewAll')}
          </a>
        </div>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-px bg-steel-200 border border-steel-200"
        >
          {PRODUCTS.map((p) => {
            const Icon = ICON_MAP[p.icon] || Icons.Snowflake
            return (
              <motion.article
                key={p.id}
                variants={card}
                className="group bg-white p-7 lg:p-9 transition-colors duration-300 hover:bg-steel-50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center justify-center w-12 h-12 border border-steel-300 text-trust-700 transition-colors group-hover:border-trust-700 group-hover:bg-trust-700 group-hover:text-white">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-steel-400 uppercase">
                    0{PRODUCTS.indexOf(p) + 1}
                  </span>
                </div>

                <div className="mt-6">
                  <span className="label-eyebrow text-steel-500">
                    {t(`products.items.${p.id}.category`)}
                  </span>
                  <h3 className="mt-2 text-xl lg:text-2xl">{t(`products.items.${p.id}.name`)}</h3>
                  <p className="mt-3 text-sm text-steel-600 leading-relaxed">
                    {t(`products.items.${p.id}.description`)}
                  </p>
                </div>

                <dl className="mt-7 border-t border-steel-200 divide-y divide-steel-200">
                  {p.specs.map((s) => (
                    <div key={s.key} className="flex items-center justify-between py-2.5 text-sm">
                      <dt className="text-steel-500">{t(`products.items.${p.id}.specs.${s.key}`)}</dt>
                      <dd className="font-mono text-steel-900 text-[13px]">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
