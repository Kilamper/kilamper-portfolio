import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Geist_Mono, Outfit } from 'next/font/google'
import '../globals.css'
import { Providers } from '@/components/providers'
import { defaultLocale, isLocale, localeMeta, locales } from '@/i18n/config'
import { createT, getDictionary } from '@/i18n/dictionaries'
import { SITE_URL } from '@/lib/site'

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
})

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}

  const t = createT(await getDictionary(lang))
  const title = t('meta.title')
  const description = t('meta.description')

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((locale) => [locale, `/${locale}`])),
        'x-default': `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: 'website',
      url: `/${lang}`,
      siteName: 'Kilian Armas Pérez',
      title,
      description,
      locale: localeMeta[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].og),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

const themeScript = `
  (function () {
    try {
      if (localStorage.getItem('theme') === 'light') {
        document.documentElement.classList.add('light')
      }
    } catch (e) {}
  })()
`

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const dictionary = await getDictionary(lang)
  const t = createT(dictionary)

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistMono.variable} ${outfit.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-primary-darker focus:px-4 focus:py-2 focus:text-white"
        >
          {t('a11y.skip')}
        </a>
        <Providers language={lang} dictionary={dictionary}>
          {children}
        </Providers>
      </body>
    </html>
  )
}
