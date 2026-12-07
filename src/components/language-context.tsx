'use client'

import { createContext, useContext, useMemo } from 'react'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

interface LanguageContextType {
  language: Locale
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({
  language,
  dictionary,
  children,
}: {
  language: Locale
  dictionary: Dictionary
  children: React.ReactNode
}) {
  const value = useMemo<LanguageContextType>(
    () => ({ language, t: (key) => dictionary[key] ?? key }),
    [language, dictionary]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
