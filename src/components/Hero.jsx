import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, FileText, Snowflake, Thermometer } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  const { t } = useTranslation()

  const stats = [
    { value: '24', label: t('hero.stats.models') },
    { value: '240', label: t('hero.stats.capacity') },
    { value: '5', label: t('hero.stats.warranty') },
    { value: '420+', label: t('hero.stats.projects') },
  ]

  return (
    <section id="top" className="relative pt-28 lg:pt-36 pb-20 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-steel-50 to-white" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.35]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, #000 40%, transparent 80%)',
        }}
      />

      <div className="container-industrial">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
              <span className="label-eyebrow inline-flex items-center gap-2">
                <span className="w-6 h-px bg-trust-700" />
                {t('hero.eyebrow')}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-5 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance"
            >
              {t('hero.title')}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 max-w-2xl text-base lg:text-lg text-steel-600 leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a href="#contact" className="btn-primary group">
                {t('hero.ctaPrimary')}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
              </a>
              <a href="#products" className="btn-ghost">
                <FileText className="w-4 h-4" strokeWidth={1.5} />
                {t('hero.ctaSecondary')}
              </a>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 border-t border-steel-200"
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  className={`py-5 ${
                    i !== 0 ? 'sm:border-l border-steel-200' : ''
                  } ${i !== 0 ? 'pl-5' : ''} ${i < stats.length - 1 ? 'border-r sm:border-r-0' : ''}`}
                >
                  <dt className="font-mono text-2xl lg:text-3xl text-steel-900 tracking-tight">{s.value}</dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-widest text-steel-500">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative aspect-[4/5] lg:aspect-[3/4] w-full">
      <div className="absolute inset-0 bg-steel-900">
        <svg
          viewBox="0 0 400 540"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cabinet" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a4a63" />
              <stop offset="100%" stopColor="#1a2535" />
            </linearGradient>
            <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#aab2bd" />
              <stop offset="100%" stopColor="#6b7280" />
            </linearGradient>
            <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#7BA7DC" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7BA7DC" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="400" height="540" fill="url(#cabinet)" />
          <rect x="40" y="40" width="320" height="460" fill="none" stroke="url(#metal)" strokeWidth="1" />
          <rect x="55" y="55" width="290" height="430" fill="none" stroke="#2D3748" strokeWidth="0.5" />

          <line x1="200" y1="55" x2="200" y2="485" stroke="#2D3748" strokeWidth="1" />
          <rect x="190" y="250" width="20" height="40" fill="url(#metal)" />
          <rect x="192" y="252" width="16" height="36" fill="#1A202C" />

          <rect x="60" y="60" width="135" height="195" fill="#243043" />
          <rect x="205" y="60" width="135" height="195" fill="#243043" />
          <rect x="60" y="290" width="135" height="195" fill="#1F2937" />
          <rect x="205" y="290" width="135" height="195" fill="#1F2937" />

          <g opacity="0.5">
            <line x1="80" y1="90" x2="190" y2="90" stroke="#3D4D63" strokeWidth="1" />
            <line x1="80" y1="130" x2="190" y2="130" stroke="#3D4D63" strokeWidth="1" />
            <line x1="80" y1="170" x2="190" y2="170" stroke="#3D4D63" strokeWidth="1" />
            <line x1="80" y1="210" x2="190" y2="210" stroke="#3D4D63" strokeWidth="1" />
          </g>

          <circle cx="127" cy="362" r="22" fill="url(#glow)" />
          <circle cx="127" cy="362" r="6" fill="#7BA7DC" />
          <text x="127" y="402" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#7BA7DC" letterSpacing="2">
            −22°C
          </text>

          <g opacity="0.4">
            <line x1="225" y1="320" x2="335" y2="320" stroke="#3D4D63" strokeWidth="1" />
            <line x1="225" y1="360" x2="335" y2="360" stroke="#3D4D63" strokeWidth="1" />
            <line x1="225" y1="400" x2="335" y2="400" stroke="#3D4D63" strokeWidth="1" />
            <line x1="225" y1="440" x2="335" y2="440" stroke="#3D4D63" strokeWidth="1" />
          </g>

          <rect x="60" y="495" width="280" height="20" fill="#0F1419" />
          <text x="200" y="510" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#A0AEC0" letterSpacing="4">
            PROHLADA · PH-F · 2400L
          </text>
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute top-5 left-5 right-5 flex items-center justify-between text-white/80 font-mono text-[10px] tracking-widest"
      >
        <span className="flex items-center gap-2">
          <Snowflake className="w-3 h-3" strokeWidth={1.5} />
          SERIES PH-F
        </span>
        <span className="flex items-center gap-2">
          <Thermometer className="w-3 h-3" strokeWidth={1.5} />
          −22°C
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur border border-steel-200 p-4"
      >
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-steel-500">
          <span>Daily consumption</span>
          <span className="text-trust-700">Optimal</span>
        </div>
        <div className="mt-2 h-1.5 bg-steel-100 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '32%' }}
            transition={{ delay: 1.1, duration: 1.2, ease: 'easeOut' }}
            className="h-full bg-trust-700"
          />
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="font-mono text-xl text-steel-900">4.8 kWh</span>
          <span className="text-[10px] font-mono text-steel-500">/ 24h</span>
        </div>
      </motion.div>
    </div>
  )
}
