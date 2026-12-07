export const locales = ['es', 'en', 'fr', 'it', 'de', 'pt', 'ja'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'es'

export const LOCALE_COOKIE = 'preferred-language'

export const localeMeta: Record<Locale, { name: string; flag: string; og: string }> = {
  es: { name: 'Español', flag: '🇪🇸', og: 'es_ES' },
  en: { name: 'English', flag: '🇺🇸', og: 'en_US' },
  fr: { name: 'Français', flag: '🇫🇷', og: 'fr_FR' },
  it: { name: 'Italiano', flag: '🇮🇹', og: 'it_IT' },
  de: { name: 'Deutsch', flag: '🇩🇪', og: 'de_DE' },
  pt: { name: 'Português', flag: '🇵🇹', og: 'pt_PT' },
  ja: { name: '日本語', flag: '🇯🇵', og: 'ja_JP' },
}

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)
