import { useTranslation } from 'react-i18next'
import { Award, FileCheck, BookOpen, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  const cols = [
    {
      title: t('footer.company'),
      links: [
        { label: t('footer.about'), href: '#' },
        { label: t('footer.career'), href: '#' },
        { label: t('footer.press'), href: '#' },
      ],
    },
    {
      title: t('footer.products'),
      links: [
        { label: t('footer.industrial'), href: '#products' },
        { label: t('footer.freezer'), href: '#products' },
        { label: t('footer.blast'), href: '#products' },
        { label: t('footer.coldroom'), href: '#products' },
      ],
    },
    {
      title: t('footer.docs'),
      links: [
        { label: t('footer.certificates'), href: '#', icon: Award },
        { label: t('footer.datasheets'), href: '#', icon: FileCheck },
        { label: t('footer.manuals'), href: '#', icon: BookOpen },
      ],
    },
  ]

  return (
    <footer className="bg-steel-900 text-steel-300">
      <div className="container-industrial py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="text-white">
              <Logo />
            </div>
            <p className="mt-5 text-sm text-steel-400 leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['ISO 9001', 'ISO 23953', 'EN 16825', 'HACCP', 'CE'].map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-1 text-[10px] font-mono tracking-widest border border-steel-700 text-steel-400"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-white">{col.title}</h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-steel-400 hover:text-white transition-colors"
                      >
                        {l.label}
                        {l.icon && <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-steel-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-steel-500 font-mono">
            {t('footer.copyright', { year })}
          </p>
          <a href="#" className="text-xs text-steel-500 hover:text-white transition-colors">
            {t('footer.legal')}
          </a>
        </div>
      </div>
    </footer>
  )
}
