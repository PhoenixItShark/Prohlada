import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ArrowRight, Check } from 'lucide-react'

const initial = { name: '', company: '', phone: '', email: '', message: '' }

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle')

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      setStatus('error')
      return
    }
    setStatus('sending')
    setTimeout(() => {
      setStatus('success')
      setForm(initial)
    }, 900)
  }

  const info = [
    { icon: Phone, label: t('contact.info.phone'), value: t('contact.info.phoneValue') },
    { icon: Mail, label: t('contact.info.email'), value: t('contact.info.emailValue') },
    { icon: MapPin, label: t('contact.info.address'), value: t('contact.info.addressValue') },
    { icon: Clock, label: t('contact.info.hours'), value: t('contact.info.hoursValue') },
  ]

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white border-t border-steel-200">
      <div className="container-industrial">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="label-eyebrow inline-flex items-center gap-2">
              <span className="w-6 h-px bg-trust-700" />
              {t('contact.eyebrow')}
            </span>
            <h2 className="mt-4 text-3xl lg:text-4xl text-balance">{t('contact.title')}</h2>
            <p className="mt-4 text-steel-600 leading-relaxed">{t('contact.subtitle')}</p>

            <ul className="mt-10 space-y-5">
              {info.map((i) => (
                <li key={i.label} className="flex items-start gap-4 border-t border-steel-200 pt-5 first:border-t-0 first:pt-0">
                  <i.icon className="w-5 h-5 text-trust-700 mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-steel-500">
                      {i.label}
                    </div>
                    <div className="mt-1 text-sm text-steel-900">{i.value}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={submit} className="bg-steel-50 border border-steel-200 p-7 lg:p-10" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label={t('contact.form.name')}
                  placeholder={t('contact.form.namePlaceholder')}
                  value={form.name}
                  onChange={update('name')}
                  required
                />
                <Field
                  label={t('contact.form.company')}
                  placeholder={t('contact.form.companyPlaceholder')}
                  value={form.company}
                  onChange={update('company')}
                />
                <Field
                  label={t('contact.form.phone')}
                  placeholder={t('contact.form.phonePlaceholder')}
                  value={form.phone}
                  onChange={update('phone')}
                  type="tel"
                  required
                />
                <Field
                  label={t('contact.form.email')}
                  placeholder={t('contact.form.emailPlaceholder')}
                  value={form.email}
                  onChange={update('email')}
                  type="email"
                />
              </div>

              <div className="mt-5">
                <label className="block text-[11px] font-mono uppercase tracking-widest text-steel-500 mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  placeholder={t('contact.form.messagePlaceholder')}
                  className="input-field resize-none"
                />
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-steel-500 max-w-xs leading-relaxed">{t('contact.form.consent')}</p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
                </button>
              </div>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2 text-sm text-trust-700 border-t border-steel-200 pt-5"
                  >
                    <Check className="w-4 h-4" strokeWidth={2} />
                    {t('contact.form.success')}
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 text-sm text-red-600 border-t border-steel-200 pt-5"
                  >
                    {t('contact.form.error')}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, ...rest }) {
  return (
    <div>
      <label className="block text-[11px] font-mono uppercase tracking-widest text-steel-500 mb-2">
        {label}
        {rest.required && <span className="text-trust-700 ml-1">*</span>}
      </label>
      <input {...rest} className="input-field" />
    </div>
  )
}
