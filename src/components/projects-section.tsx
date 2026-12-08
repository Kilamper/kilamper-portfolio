'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { m } from 'framer-motion'
import { IconBrandGithub, IconDownload, IconExternalLink } from '@tabler/icons-react'
import projectsData from '../../data/projects.json'
import { useLanguage } from './language-context'
import { Kw } from './code-text'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

interface Project {
  id: string
  title: string
  image: string
  categories: string[]
  technologies: string[]
  githubUrl: string
  demoUrl: string
  downloadUrl: string
  highlighted: boolean
  thesis: boolean
}

const allProjects: Project[] = projectsData.projects

const filters = ['all', 'web', '3d', 'mobile', 'java'] as const
type Filter = (typeof filters)[number]

const SPAN_CLASSES: Record<number, string> = {
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  6: 'lg:col-span-6',
}

// Column spans (out of 6) so every row of the grid is filled
function layoutSpans(count: number): number[] {
  const spans: number[] = []
  let remaining = count

  while (remaining > 0) {
    if (remaining === 1) {
      spans.push(6)
      remaining = 0
    } else if (remaining % 3 === 0) {
      spans.push(...Array<number>(remaining).fill(2))
      remaining = 0
    } else if (remaining % 2 === 0) {
      spans.push(...Array<number>(remaining).fill(3))
      remaining = 0
    } else {
      spans.push(2, 2, 2)
      remaining -= 3
    }
  }
  return spans
}

function ProjectCard({
  project,
  big,
  spanClass,
  index,
}: {
  project: Project
  big: boolean
  spanClass: string
  index: number
}) {
  const { t } = useLanguage()

  const linkClass =
    'flex flex-1 items-center justify-center gap-2 rounded-md border border-primary-darker/40 py-1.5 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-primary-darker hover:text-white'

  return (
    <m.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: 'easeOut' }}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors duration-300 hover:border-primary-darker ${
        big ? 'md:col-span-2 lg:col-span-6 lg:flex-row border-primary-darker/40' : spanClass
      } ${big ? '' : 'border-outline'}`}
    >
      <div className={`relative overflow-hidden aspect-[21/10] ${big ? 'lg:w-[58%] lg:shrink-0' : ''}`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={big ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
        {project.demoUrl && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-background/70 px-2.5 py-1 font-mono text-[11px] text-emerald-500 backdrop-blur">
            <span aria-hidden="true" className="status-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          {project.highlighted && (
            <span className="rounded-full bg-primary-darker px-3 py-1 font-mono text-[11px] text-white">
              {t('projects.badge.featured')}
            </span>
          )}
          {project.thesis && (
            <span className="rounded-full border border-primary/40 bg-background/70 px-3 py-1 font-mono text-[11px] text-primary backdrop-blur">
              {t('projects.badge.tfg')}
            </span>
          )}
        </div>
      </div>

      <div className={`flex flex-col gap-4 p-6 ${big ? 'lg:flex-1 lg:justify-center lg:p-10' : ''}`}>
        <h3 className={`text-foreground ${big ? 'text-3xl' : 'text-2xl'}`}>{project.title}</h3>
        <p className="text-muted-foreground">{t(`projects.desc.${project.id}`)}</p>

        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-primary-darker/10 px-3 py-1 font-mono text-xs text-primary"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex gap-3 pt-1">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <IconBrandGithub className="w-5 h-5" />
            {t('projects.btn.code')}
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <IconExternalLink className="w-5 h-5" />
              {t('projects.btn.demo')}
            </a>
          )}
          {project.downloadUrl && (
            <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <IconDownload className="w-5 h-5" />
              {t('projects.btn.download')}
            </a>
          )}
        </div>
      </div>
    </m.article>
  )
}

export function ProjectsSection() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(
    () =>
      allProjects
        .filter((project) => filter === 'all' || project.categories.includes(filter))
        .sort((a, b) => Number(b.highlighted) - Number(a.highlighted)),
    [filter]
  )

  const hasBig = visible.length >= 2 && visible[0].highlighted
  // The featured card takes a full row; the rest fill their own rows
  const spans = layoutSpans(hasBig ? visible.length - 1 : visible.length)
  const spanFor = (index: number) => (hasBig ? spans[index - 1] : spans[index])

  const filterLabel = (value: Filter) => (value === 'java' ? 'Java' : t(`projects.filter.${value}`))

  return (
    <section id="projects" className="py-20 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label={
            <>
              <Kw>ls</Kw> ./projects
            </>
          }
          title={t('projects.title')}
          highlight={t('projects.title.highlight')}
          subtitle={t('projects.subtitle')}
        />

        <Reveal>
          <div role="group" aria-label={t('projects.filter.label')} className="mb-8 flex flex-wrap gap-2">
            {filters.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                aria-label={filterLabel(value)}
                onClick={() => setFilter(value)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200 ${
                  filter === value
                    ? 'border-primary-darker bg-primary-darker text-white'
                    : 'border-outline text-muted-foreground hover:border-primary hover:text-primary'
                }`}
              >
                {value}/
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {visible.map((project, index) => (
            <ProjectCard
              key={`${filter}-${project.id}`}
              project={project}
              index={index}
              big={(hasBig && index === 0) || visible.length === 1}
              spanClass={SPAN_CLASSES[spanFor(index)] ?? 'lg:col-span-2'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
