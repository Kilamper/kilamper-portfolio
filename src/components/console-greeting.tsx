'use client'

import { useEffect } from 'react'
import { useLanguage } from './language-context'

const LOGO = ['█ ▄▀', '██▀ ', '██▄ ', '█ ▀▄'].join('\n')

export function ConsoleGreeting() {
  const { language, t } = useLanguage()

  useEffect(() => {
    const url = `${window.location.origin}/${language}#contact`
    console.log(`%c${LOGO}`, 'color:#a78bfa;font-family:monospace;font-size:14px;font-weight:bold')
    console.log(`%c${t('console.greeting')}%c ${url}`, 'color:#a78bfa;font-weight:bold', 'color:inherit')
  }, [language, t])

  return null
}
