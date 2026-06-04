import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import ua from './locales/ua.json'
import ru from './locales/ru.json'
import en from './locales/en.json'

export const SUPPORTED_LANGUAGES = [
  { code: 'ua', label: 'UA', full: 'Українська' },
  { code: 'ru', label: 'RU', full: 'Русский' },
  { code: 'en', label: 'EN', full: 'English' },
]

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ua: { translation: ua },
      ru: { translation: ru },
      en: { translation: en },
    },
    fallbackLng: 'ua',
    supportedLngs: ['ua', 'ru', 'en'],
    nonExplicitSupportedLngs: false,
    load: 'languageOnly',
    cleanCode: true,
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'prohlada.lang',
    },
  })

const supported = ['ua', 'ru', 'en']
if (!supported.includes(i18n.language)) {
  i18n.changeLanguage('ua')
}

export default i18n
