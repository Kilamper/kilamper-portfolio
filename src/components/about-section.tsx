import {
  IconCamera,
  IconDeviceGamepad,
  IconDeviceTvOld,
  IconExternalLink,
  IconHelmet,
} from '@tabler/icons-react'
import type { Translate } from '@/i18n/dictionaries'
import { SOCIAL } from '@/lib/site'
import { AboutIllustration } from './about-illustration'
import { Kw, Str } from './code-text'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const rowClass =
  'flex items-center gap-3 px-4 py-3 text-foreground transition-colors duration-200 hover:bg-primary-darker/10'

function EditorTab({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-2 border-b border-outline px-4 py-2 font-mono text-xs text-muted-foreground"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-primary-darker/60" />
      <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
      <span className="h-2.5 w-2.5 rounded-full bg-accent/30" />
      <span className="ml-2 text-primary">{name}</span>
    </div>
  )
}

function LineNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="w-4 shrink-0 text-right font-mono text-xs text-muted-foreground/60"
    >
      {n}
    </span>
  )
}

export function AboutSection({ t }: { t: Translate }) {
  return (
    <section id="about" className="py-20 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label={
            <>
              <Kw>import</Kw> about <Kw>from</Kw> <Str>{"'me'"}</Str>
            </>
          }
          title={t('about.title')}
          highlight={t('about.title.highlight')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal x={-50} y={0}>
            {/* Soft fade on the right, where the desk is cut by the artboard */}
            <div
              style={{
                WebkitMaskImage: 'linear-gradient(to right, black 82%, transparent)',
                maskImage: 'linear-gradient(to right, black 82%, transparent)',
              }}
            >
              <AboutIllustration className="h-auto w-full" />
            </div>
          </Reveal>

          <Reveal x={50} y={0} className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-outline bg-card">
              <EditorTab name="README.md" />
              <div className="space-y-4 p-6">
                <h3 className="text-2xl text-foreground">
                  <span aria-hidden="true" className="mr-2 font-mono text-primary">
                    #
                  </span>
                  {t('hero.greeting')} {t('hero.surname')}
                </h3>
                <p className="text-lg leading-relaxed text-foreground">{t('about.bio1')}</p>
                <blockquote className="border-l-2 border-primary-darker pl-4 text-lg leading-relaxed text-muted-foreground">
                  {t('about.bio2')}
                </blockquote>
              </div>
            </div>

            <div className="pt-6">
              <h3 className="mb-4 text-xl text-primary">{t('about.notcoding')}</h3>
              <div className="overflow-hidden rounded-xl border border-outline bg-card">
                <EditorTab name="interests.json" />
                <ul className="divide-y divide-outline/60">
                  <li className={rowClass}>
                    <LineNumber n={1} />
                    <IconDeviceTvOld className="h-5 w-5 text-primary" />
                    <span>{t('about.movies')}</span>
                  </li>
                  <li className={rowClass}>
                    <LineNumber n={2} />
                    <IconHelmet className="h-5 w-5 text-primary" />
                    <span>{t('about.formula1')}</span>
                  </li>
                  <li>
                    <a
                      href={SOCIAL.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${rowClass} justify-between`}
                    >
                      <span className="flex items-center gap-3">
                        <LineNumber n={3} />
                        <IconCamera className="h-5 w-5 text-primary" />
                        <span>{t('about.photography')}</span>
                      </span>
                      <IconExternalLink className="h-4 w-4 text-muted-foreground" />
                    </a>
                  </li>
                  <li className={rowClass}>
                    <LineNumber n={4} />
                    <IconDeviceGamepad className="h-5 w-5 text-primary" />
                    <span>{t('about.videogames')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
