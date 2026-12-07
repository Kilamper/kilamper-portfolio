import {
  IconBolt,
  IconBulb,
  IconClock,
  IconCode,
  IconCube,
  IconCurrentLocation,
  IconDatabase,
  IconDeviceMobile,
  IconMessage,
  IconPalette,
  IconSparkles,
  IconUsers,
} from '@tabler/icons-react'
import type { Translate } from '@/i18n/dictionaries'
import type { LanguageStat } from '@/lib/github'
import { Kw, Str } from './code-text'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const techGroups = [
  { key: 'skills.frontend', command: '/frontend', Icon: IconCode },
  { key: 'skills.backend', command: '/backend', Icon: IconDatabase },
  { key: 'skills.mobile', command: '/mobile', Icon: IconDeviceMobile },
  { key: 'skills.ai', command: '/ai', Icon: IconSparkles },
  { key: 'skills.threed', command: '/3d', Icon: IconCube },
  { key: 'skills.design', command: '/design', Icon: IconPalette },
] as const

const softSkills = [
  { key: 'skills.teamwork', Icon: IconUsers },
  { key: 'skills.creative', Icon: IconBulb },
  { key: 'skills.goals', Icon: IconCurrentLocation },
  { key: 'skills.communication', Icon: IconMessage },
  { key: 'skills.time', Icon: IconClock },
  { key: 'skills.adaptability', Icon: IconBolt },
] as const

const LANGUAGE_COLORS = ['#a78bfa', '#6d28d9', '#c084fc', '#8b5cf6', '#ddd6fe', '#5b21b6']
const OTHER_COLOR = '#475569'

function LanguagesPanel({ languages, t }: { languages: LanguageStat[]; t: Translate }) {
  const covered = languages.reduce((sum, language) => sum + language.percent, 0)
  const others = Math.max(0, 100 - covered)

  const description = languages
    .map((language) => `${language.name} ${language.percent.toFixed(0)}%`)
    .join(', ')

  return (
    <Reveal className="rounded-2xl border border-outline bg-card p-6 sm:p-8">
      <p aria-hidden="true" className="mb-3 font-mono text-xs text-muted-foreground">
        <span className="text-fuchsia-500">!</span> <Kw>npx</Kw> skills add <Str>github-languages</Str>
      </p>
      <h3 className="text-2xl text-foreground">{t('stack.languages.title')}</h3>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">{t('stack.languages.desc')}</p>

      <div role="img" aria-label={description} className="mb-6 flex h-3.5 gap-[3px] overflow-hidden rounded-full">
        {languages.map((language, index) => (
          <span
            key={language.name}
            className="block h-full"
            style={{
              width: `${language.percent}%`,
              backgroundColor: LANGUAGE_COLORS[index % LANGUAGE_COLORS.length],
            }}
          />
        ))}
        {others > 0.5 && (
          <span className="block h-full" style={{ width: `${others}%`, backgroundColor: OTHER_COLOR }} />
        )}
      </div>

      <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {languages.map((language, index) => (
          <li key={language.name} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-[3px]"
              style={{ backgroundColor: LANGUAGE_COLORS[index % LANGUAGE_COLORS.length] }}
            />
            <span className="text-foreground">{language.name}</span>
            <span className="ml-auto font-mono text-xs text-muted-foreground">
              {language.percent.toFixed(0)}% · {language.repos} {t('stack.languages.repos')}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function SkillsSection({ t, languages }: { t: Translate; languages: LanguageStat[] | null }) {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label={
            <>
              <Kw>/skills</Kw>
            </>
          }
          title={t('skills.title')}
          highlight={t('skills.title.highlight')}
          subtitle={t('skills.subtitle')}
        />

        {languages && languages.length > 0 && (
          <div className="mb-12">
            <LanguagesPanel languages={languages} t={t} />
          </div>
        )}

        <h3 className="mb-6 text-2xl text-primary">{t('skills.hard')}</h3>
        <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techGroups.map(({ key, command, Icon }, index) => (
            <Reveal key={key} delay={index * 0.05}>
              <div className="group h-full rounded-xl border border-outline bg-card p-6 transition-colors duration-300 hover:border-primary-darker">
                <p aria-hidden="true" className="mb-3 font-mono text-xs text-primary/80">
                  {command}
                </p>
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-lg bg-primary-darker/10 p-2.5 text-primary transition-colors duration-300 group-hover:bg-primary-darker group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="text-lg text-foreground">{t(key)}</h4>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {t(`${key}.desc`)
                    .split(', ')
                    .map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-primary-darker/10 px-3 py-1 font-mono text-xs text-primary"
                      >
                        {tech}
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="mb-6 text-2xl text-primary">{t('skills.soft')}</h3>
        <ul className="flex flex-wrap gap-3">
          {softSkills.map(({ key, Icon }) => (
            <li
              key={key}
              title={t(`${key}.desc`)}
              className="flex items-center gap-2 rounded-full border border-outline bg-card px-4 py-2 text-sm text-foreground"
            >
              <Icon className="h-4 w-4 text-primary" />
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
