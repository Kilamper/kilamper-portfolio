'use client'

import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { LanguageProvider } from './language-context'

export function Providers({
  language,
  dictionary,
  children,
}: {
  language: Locale
  dictionary: Dictionary
  children: React.ReactNode
}) {
  return (
    <LanguageProvider language={language} dictionary={dictionary}>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation}>{children}</LazyMotion>
      </MotionConfig>
    </LanguageProvider>
  )
}
