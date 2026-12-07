import Image from 'next/image'
import {
  IconCamera,
  IconDeviceGamepad,
  IconDeviceTvOld,
  IconExternalLink,
  IconHelmet,
} from '@tabler/icons-react'
import type { Translate } from '@/i18n/dictionaries'
import { SOCIAL } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const interestClass =
  'flex items-center gap-3 rounded-lg border border-outline bg-card p-4 transition-all duration-300 hover:scale-[1.03] hover:border-primary-darker'

export function AboutSection({ t }: { t: Translate }) {
  return (
    <section id="about" className="py-20 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="/about"
          title={t('about.title')}
          highlight={t('about.title.highlight')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal x={-50} y={0}>
            <Image
              src="/about-image.svg"
              width={1000}
              height={1000}
              alt=""
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full object-cover"
            />
          </Reveal>

          <Reveal x={50} y={0} className="space-y-6">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-foreground">{t('about.bio1')}</p>
              <p className="text-lg leading-relaxed text-muted-foreground">{t('about.bio2')}</p>
            </div>

            <div className="pt-6">
              <h3 className="mb-4 text-xl text-primary">{t('about.notcoding')}</h3>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <li className={interestClass}>
                  <IconDeviceTvOld className="h-6 w-6 text-primary" />
                  <span className="text-foreground">{t('about.movies')}</span>
                </li>
                <li className={interestClass}>
                  <IconHelmet className="h-6 w-6 text-primary" />
                  <span className="text-foreground">{t('about.formula1')}</span>
                </li>
                <li>
                  <a
                    href={SOCIAL.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${interestClass} justify-between`}
                  >
                    <span className="flex items-center gap-3">
                      <IconCamera className="h-6 w-6 text-primary" />
                      <span className="text-foreground">{t('about.photography')}</span>
                    </span>
                    <IconExternalLink className="h-4 w-4 text-muted-foreground" />
                  </a>
                </li>
                <li className={interestClass}>
                  <IconDeviceGamepad className="h-6 w-6 text-primary" />
                  <span className="text-foreground">{t('about.videogames')}</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
