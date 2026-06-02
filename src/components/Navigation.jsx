import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Globe } from 'lucide-react'
import Logo from './Logo'
import { SUPPORTED_LANGUAGES } from '../i18n'

export default function Navigation() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [openMobile, setOpenMobile] = useState(false)
  const [openLang, setOpenLang] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setOpenLang(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === i18n.language) || SUPPORTED_LANGUAGES[0]

  const links = [
    { href: '#products', label: t('nav.products') },
    { href: '#benefits', label: t('nav.benefits') },
    { href: '#contact', label: t('nav.contact') },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur border-b border-steel-200' : 'bg-transparent'
      }`}
    >
      <div className="container-industrial flex items-center justify-between h-16 lg:h-20">
        <Logo />

        <nav className="hidden lg:flex items-center gap-10" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-steel-600 hover:text-steel-900 transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setOpenLang((v) => !v)}
              className="flex items-center gap-2 px-3 h-9 border border-steel-300 text-xs font-mono tracking-widest text-steel-700 hover:border-steel-800 hover:text-steel-900 transition-colors"
              aria-haspopup="listbox"
              aria-expanded={openLang}
            >
              <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{currentLang.label}</span>
              <ChevronDown className="w-3 h-3" strokeWidth={1.5} />
            </button>
            <AnimatePresence>
              {openLang && (
                <motion.ul
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-40 bg-white border border-steel-200 shadow-lg py-1"
                  role="listbox"
                >
                  {SUPPORTED_LANGUAGES.map((lng) => (
                    <li key={lng.code}>
                      <button
                        type="button"
                        onClick={() => {
                          i18n.changeLanguage(lng.code)
                          setOpenLang(false)
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-steel-50 ${
                          lng.code === currentLang.code ? 'text-trust-700' : 'text-steel-700'
                        }`}
                        role="option"
                        aria-selected={lng.code === currentLang.code}
                      >
                        <span>{lng.full}</span>
                        <span className="font-mono text-[11px] text-steel-400">{lng.label}</span>
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <a href="#contact" className="hidden md:inline-flex btn-primary !py-2.5 !px-4 text-[13px]">
            {t('nav.cta')}
          </a>

          <button
            type="button"
            onClick={() => setOpenMobile((v) => !v)}
            className="lg:hidden p-2 -mr-2 text-steel-800"
            aria-label="Toggle menu"
            aria-expanded={openMobile}
          >
            {openMobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-steel-200 bg-white"
          >
            <nav className="container-industrial py-4 flex flex-col" aria-label="Mobile">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpenMobile(false)}
                  className="py-3 text-sm text-steel-700 border-b border-steel-100 last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpenMobile(false)} className="btn-primary mt-4 self-start">
                {t('nav.cta')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
