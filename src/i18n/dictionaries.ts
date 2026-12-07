import type { Locale } from './config'

export type Dictionary = Record<string, string>

const loaders: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  es: () => import('@/dictionaries/es.json'),
  en: () => import('@/dictionaries/en.json'),
  fr: () => import('@/dictionaries/fr.json'),
  it: () => import('@/dictionaries/it.json'),
  de: () => import('@/dictionaries/de.json'),
  pt: () => import('@/dictionaries/pt.json'),
  ja: () => import('@/dictionaries/ja.json'),
}

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  (await loaders[locale]()).default

export type Translate = (key: string) => string

export const createT =
  (dictionary: Dictionary): Translate =>
  (key) =>
    dictionary[key] ?? key
