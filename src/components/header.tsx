'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  IconBriefcase,
  IconChevronDown,
  IconCode,
  IconHome,
  IconMail,
  IconStack2,
  IconUser,
} from '@tabler/icons-react'
import { AnimatePresence, m } from 'framer-motion'
import { LOCALE_COOKIE, localeMeta, locales } from '@/i18n/config'
import { useLanguage } from './language-context'

const sections = [
  { id: 'hero', key: 'nav.home', Icon: IconHome },
  { id: 'experience', key: 'nav.experience', Icon: IconBriefcase },
  { id: 'projects', key: 'nav.projects', Icon: IconCode },
  { id: 'skills', key: 'nav.skills', Icon: IconStack2 },
  { id: 'about', key: 'nav.about', Icon: IconUser },
  { id: 'contact', key: 'nav.contact', Icon: IconMail },
] as const

type Theme = 'dark' | 'light'

export const Header = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>('dark')
  const [activeId, setActiveId] = useState<string>('hero')

  const { language, t } = useLanguage()
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const lastScrollY = useRef(0)

  useEffect(() => {
    // Sync with the class applied by the inline script before hydration
    setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark')
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement

    root.classList.add('theme-transition')
    root.classList.toggle('light', next === 'light')
    window.setTimeout(() => root.classList.remove('theme-transition'), 350)

    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable: theme still applies for this visit
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      setIsVisible(current < 50 || current < lastScrollY.current)
      lastScrollY.current = current
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    for (const { id } of sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDropdownOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const hrefForLocale = (code: string) => {
    const segments = pathname.split('/')
    segments[1] = code
    return segments.join('/') || `/${code}`
  }

  const rememberLocale = (code: string) => {
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`
    setIsDropdownOpen(false)
  }

  const currentLang = localeMeta[language]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="backdrop-blur-md bg-background/80 border-b border-outline/50">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <div className="flex items-center justify-between gap-4">
            <a href="#hero" aria-label="Kilamper" className="flex items-center gap-2 shrink-0">
              <Image src="/img/logo-k.png" alt="" width={36} height={36} priority />
              <span className="hidden sm:inline font-semibold tracking-tight text-foreground">
                Kilamper
              </span>
            </a>

            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex items-center gap-1 lg:gap-2">
                {sections.map(({ id, key, Icon }) => {
                  const active = activeId === id
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={active ? 'true' : undefined}
                        className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors duration-200 ${
                          active
                            ? 'bg-primary-darker/15 text-primary'
                            : 'text-muted-foreground hover:text-primary'
                        }`}
                      >
                        <Icon className="hidden lg:block w-4 h-4" />
                        {t(key)}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((open) => !open)}
                  aria-label={t('a11y.language')}
                  aria-haspopup="listbox"
                  aria-expanded={isDropdownOpen}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-card border border-outline hover:border-primary/50 text-sm text-foreground transition-colors duration-300 cursor-pointer select-none font-medium active:scale-95"
                >
                  <span>{currentLang.flag}</span>
                  <span className="hidden sm:inline">{currentLang.name}</span>
                  <IconChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${
                      isDropdownOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <m.ul
                      role="listbox"
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute right-0 mt-2 py-1.5 w-44 bg-card/95 backdrop-blur-md border border-outline rounded-xl shadow-2xl z-50 overflow-hidden"
                    >
                      {locales.map((code) => (
                        <li key={code} role="option" aria-selected={language === code}>
                          <Link
                            href={hrefForLocale(code)}
                            hrefLang={code}
                            scroll={false}
                            onClick={() => rememberLocale(code)}
                            className={`flex items-center justify-between w-full px-4 py-2 text-sm text-left hover:bg-primary-darker/15 hover:text-primary transition-colors duration-200 ${
                              language === code
                                ? 'bg-primary-darker/10 text-primary font-semibold'
                                : 'text-foreground'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span>{localeMeta[code].flag}</span>
                              <span>{localeMeta[code].name}</span>
                            </span>
                            {language === code && (
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            )}
                          </Link>
                        </li>
                      ))}
                    </m.ul>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                role="switch"
                aria-checked={theme === 'light'}
                aria-label={t('a11y.theme')}
                className={`w-14 h-8 rounded-full p-1 flex items-center cursor-pointer relative select-none border ${
                  theme === 'dark'
                    ? 'bg-[#18181b] border-outline/40'
                    : 'bg-[#e4e4e7] border-slate-300'
                }`}
              >
                <span
                  className={`w-6 h-6 flex items-center justify-center rounded-full transition-transform duration-300 ease-out ${
                    theme === 'dark' ? 'translate-x-6' : 'translate-x-0'
                  }`}
                >
                  {theme === 'dark' ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                      aria-hidden="true"
                      style={{ filter: 'drop-shadow(0 0 3px rgba(147, 197, 253, 0.6))' }}
                    >
                      <defs>
                        <linearGradient id="moonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#bae6fd" />
                          <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                      </defs>
                      <path d="M12 3a9 9 0 1 0 9 9 9.75 9.75 0 0 1-9-9Z" fill="url(#moonGradient)" />
                    </svg>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-full"
                      style={{
                        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #dc2626 100%)',
                        boxShadow: '0 0 8px rgba(234, 88, 12, 0.6)',
                      }}
                    />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
