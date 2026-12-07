'use client'

import Image from 'next/image'
import { m } from 'framer-motion'
import { IconBrandGithub, IconBrandLinkedin, IconArrowRight, IconMail } from '@tabler/icons-react'
import { SOCIAL } from '@/lib/site'
import { Kw, Punct, Str } from './code-text'
import { LocalClock } from './local-clock'
import { useLanguage } from './language-context'

interface HeroStats {
  projects: number
  years: number
  technologies: number
}

export const HeroSection = ({ stats }: { stats: HeroStats }) => {
  const { t } = useLanguage()

  const statItems = [
    { value: String(stats.projects), label: t('hero.stat.projects') },
    { value: `${stats.years}+`, label: t('hero.stat.experience') },
    { value: String(stats.technologies), label: t('hero.stat.tech') },
  ]

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 pt-28 pb-20 relative overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center relative z-10">
        <div className="space-y-7">
          <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-outline bg-card px-4 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="status-dot w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {t('hero.status')}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Las Palmas de G.C. · <LocalClock />
            </span>
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.98] tracking-tight">
            <span className="text-foreground">{t('hero.greeting')}</span>
            <br />
            <span className="text-primary">{t('hero.surname')}</span>
            <span aria-hidden="true" className="cursor-blink text-primary">
              _
            </span>
          </h1>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-xl">{t('hero.role')}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-darker px-5 py-3 text-white transition-colors duration-300 hover:bg-primary-dark"
            >
              {t('hero.cta.projects')}
              <IconArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-outline px-5 py-3 text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              <IconMail className="w-5 h-5" />
              {t('hero.contact')}
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-lg text-muted-foreground transition-colors duration-300 hover:text-primary hover:bg-primary-darker/10"
            >
              <IconBrandLinkedin className="w-6 h-6" />
            </a>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-lg text-muted-foreground transition-colors duration-300 hover:text-primary hover:bg-primary-darker/10"
            >
              <IconBrandGithub className="w-6 h-6" />
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-10 gap-y-4 pt-6">
            {statItems.map(({ value, label }) => (
              <li key={label}>
                <p className="text-3xl font-semibold text-foreground tabular-nums">{value}</p>
                <p className="font-mono text-xs text-muted-foreground">{label}</p>
              </li>
            ))}
          </ul>

        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[400px]">
            <m.div
              initial={{ rotate: 0, x: 0, y: 0, scale: 0.95, opacity: 0 }}
              animate={{ rotate: -8, x: -16, y: 12, scale: 1, opacity: 0.8 }}
              whileHover={{ rotate: -15, x: -32, y: 24 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.2 }}
              className="absolute inset-0 bg-card border border-outline/60 rounded-2xl shadow-xl flex flex-col justify-between p-6 select-none overflow-hidden"
              style={{ zIndex: 1 }}
              aria-hidden="true"
            >
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 2px 2px, var(--primary) 1px, transparent 0)',
                  backgroundSize: '16px 16px',
                }}
              />
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-primary/50 tracking-wider">
                  PORTFOLIO.TSX
                </span>
                <span className="text-xs text-primary/30 font-bold">K</span>
              </div>
              <div className="my-auto space-y-2">
                <div className="w-12 h-1.5 bg-primary/20 rounded-full" />
                <div className="w-20 h-1.5 bg-primary/10 rounded-full" />
                <div className="w-16 h-1.5 bg-primary/15 rounded-full" />
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[9px] font-mono text-muted-foreground/60">© 2026</span>
                <span className="text-[10px] font-mono text-primary/60">FULL STACK</span>
              </div>
            </m.div>

            <m.div
              initial={{ rotate: 0, x: 0, y: 0, scale: 0.98, opacity: 0 }}
              animate={{ rotate: 4, x: 12, y: -6, scale: 1, opacity: 0.9 }}
              whileHover={{ rotate: 10, x: 28, y: -12 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.1 }}
              className="absolute inset-0 bg-gradient-to-br from-card to-background border border-primary/20 rounded-2xl shadow-xl flex flex-col justify-between p-6 select-none overflow-hidden"
              style={{ zIndex: 2 }}
              aria-hidden="true"
            >
              <Image
                src="/img/logo-k.png"
                alt=""
                width={160}
                height={160}
                className="absolute -right-6 -bottom-6 w-40 h-40 opacity-[0.12]"
              />
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-primary/60 tracking-wider">
                  DEV.BUILD
                </span>
                <span className="text-xs text-primary/40 font-bold">A</span>
              </div>
              <div className="my-auto space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500/60 animate-pulse" />
                  <span className="text-[11px] font-mono text-foreground/60">Ready to build</span>
                </div>
                <div className="text-xs font-mono text-primary/60">{"const dev = 'creative'"}</div>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[9px] font-mono text-muted-foreground/50">ENGINEER</span>
                <span className="text-xs text-primary/40">⚡</span>
              </div>
            </m.div>

            <m.div
              initial={{ rotate: 0, x: 0, y: 0, scale: 0.95, opacity: 0 }}
              animate={{ rotate: 8, x: -24, y: 28, scale: 1, opacity: 1 }}
              whileHover={{ rotate: 0, x: -30, y: 36 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.3 }}
              className="absolute -bottom-8 -left-6 hidden sm:block lg:-left-12"
              style={{ zIndex: 4 }}
            >
              <pre
                aria-hidden="true"
                className="rounded-xl border border-outline bg-card/95 px-4 py-3 shadow-xl backdrop-blur font-mono text-xs leading-relaxed text-foreground/70"
              >
                <code>
                  <span className="block">
                    <Kw>const</Kw> kilian <Punct>=</Punct> <Punct>{'{'}</Punct>
                  </span>
                  <span className="block pl-4">
                    role<Punct>:</Punct> <Str>{"'Full Stack'"}</Str>
                    <Punct>,</Punct>
                  </span>
                  <span className="block pl-4">
                    at<Punct>:</Punct> <Str>{"'Grupo ARI'"}</Str>
                    <Punct>,</Punct>
                  </span>
                  <span className="block pl-4">
                    skills<Punct>:</Punct> <Punct>[</Punct>
                    <Str>{"'/laravel'"}</Str>
                    <Punct>,</Punct> <Str>{"'/next.js'"}</Str>
                    <Punct>,</Punct> <Str>{"'/unity'"}</Str>
                    <Punct>]</Punct>
                    <Punct>,</Punct>
                  </span>
                  <span className="block pl-4">
                    coffee<Punct>:</Punct> <Kw>Infinity</Kw>
                    <Punct>,</Punct>
                  </span>
                  <span className="block">
                    <Punct>{'}'}</Punct>
                  </span>
                </code>
              </pre>
            </m.div>
            <m.div
              initial={{ rotate: 0, x: 0, y: 0, scale: 0.96 }}
              animate={{ rotate: -2, x: -2, y: 2, scale: 1 }}
              whileHover={{ rotate: 0, x: 0, y: -16, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="absolute inset-0 rounded-2xl shadow-2xl overflow-hidden border border-outline bg-card"
              style={{ zIndex: 3 }}
            >
              <Image
                src="/img/profile-image-square.webp"
                alt="Kilian Jesús Armas Pérez"
                width={500}
                height={500}
                sizes="(min-width: 1024px) 360px, 320px"
                className="w-full h-full object-cover rounded-2xl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" />
            </m.div>
          </div>
        </div>
      </div>
    </section>
  )
}
