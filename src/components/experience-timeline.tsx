import Image from 'next/image'
import { IconExternalLink, IconSchool } from '@tabler/icons-react'
import experienceData from '../../data/experience.json'
import type { Translate } from '@/i18n/dictionaries'
import { Kw, Str } from './code-text'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

interface Experience {
  id: string
  type: string
  company: string
  active: boolean
  logo: string
  link: string
  git: { type: string; id: string; ref: string }
}

const experiences: Experience[] = experienceData.experience

function TimelineItem({ experience, index, t }: { experience: Experience; index: number; t: Translate }) {
  const { id, active, company, logo, link, git } = experience
  const tasksKey = `exp.tasks.${id}`
  const tasks = t(tasksKey) !== tasksKey ? t(tasksKey) : ''

  return (
    <Reveal x={-40} y={0} delay={index * 0.08} className="relative pl-10 pb-10 last:pb-0">
      <div className="absolute left-[11px] top-3 bottom-0 w-[2px] bg-gradient-to-b from-primary-darker to-transparent" />
      <span
        aria-hidden="true"
        className={`absolute left-[5px] top-3 w-3.5 h-3.5 rounded-full border-2 border-background ${
          active ? 'status-dot bg-emerald-400' : 'bg-primary-darker'
        }`}
      />

      <div
        className={`bg-card border rounded-xl p-6 transition-colors duration-300 hover:border-primary-darker ${
          active ? 'border-primary-darker/60' : 'border-outline'
        }`}
      >
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            {logo ? (
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-white">
                <Image
                  src={logo}
                  alt={`${company} logo`}
                  width={64}
                  height={64}
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-lg bg-primary-darker/10 text-primary flex items-center justify-center">
                <IconSchool className="w-8 h-8" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p aria-hidden="true" className="mb-2 font-mono text-xs text-muted-foreground">
              <span className="text-primary">{git.type}</span> {git.id}
              {git.ref && (
                <>
                  {' '}
                  (<span className="text-accent">{git.ref}</span>)
                </>
              )}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
              <h3 className="text-xl text-foreground">{t(`exp.role.${id}`)}</h3>
              <span className="font-mono text-xs text-primary whitespace-nowrap pt-1.5">
                {t(`exp.period.${id}`)}
              </span>
            </div>

            {(company || active) && (
              <p className="flex flex-wrap items-center gap-3 text-primary mb-2">
                {company}
                {active && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-500">
                    <span className="status-dot w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {t('exp.badge.current')}
                  </span>
                )}
              </p>
            )}

            <p className="text-muted-foreground">{t(`exp.desc.${id}`)}</p>

            {tasks && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-primary marker:text-primary">
                <li>{tasks}</li>
              </ul>
            )}

            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                {t('exp.link.tfg')}
                <IconExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function ExperienceTimeline({ t }: { t: Translate }) {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label={
            <>
              <Kw>git</Kw> log <Str>--experience</Str>
            </>
          }
          title={t('exp.title')}
          highlight={t('exp.title.highlight')}
          subtitle={t('exp.subtitle')}
        />

        <div className="relative">
          {experiences.map((experience, index) => (
            <TimelineItem key={experience.id} experience={experience} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
