import { createContext, useContext, useState, useCallback } from 'react'
import { translations } from '../locales'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  const t = useCallback((path, fallback = '') => {
    const keys = path.split('.')
    let value = translations[language]
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key]
      } else {
        return fallback
      }
    }
    if (value !== undefined && value !== null) {
      return value
    }
    return fallback
  }, [language])

  const changeLanguage = useCallback((lang) => {
    setLanguage(lang)
  }, [])

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useTranslation must be used within LanguageProvider')
  return context
}
