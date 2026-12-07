import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react'
import type { Translate } from '@/i18n/dictionaries'
import type { GithubProfile } from '@/lib/github'
import { GITHUB_USER, SOCIAL } from '@/lib/site'
import { Kw, Punct, Str } from './code-text'
import { ContactForm } from './contact-form'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const LINKEDIN_PATH = 'linkedin.com/in/kilamper'

function GetCard({
  href,
  label,
  path,
  Icon,
  json,
}: {
  href: string
  label: string
  path: string
  Icon: typeof IconBrandGithub
  json?: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-4 rounded-2xl border border-outline bg-card p-6 transition-colors duration-300 hover:border-primary-darker"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <span className="rounded-lg bg-primary-darker/10 p-3 text-primary transition-colors duration-300 group-hover:bg-primary-darker group-hover:text-white">
            <Icon className="h-7 w-7" />
          </span>
          <span className="text-xl text-foreground">{label}</span>
        </span>
        <span
          aria-hidden="true"
          className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-500"
        >
          200 OK
        </span>
      </span>

      <span
        aria-hidden="true"
        className="block rounded-lg border border-outline/70 bg-background/60 px-3 py-2 font-mono text-xs leading-relaxed text-muted-foreground"
      >
        <span className="block">
          <Kw>GET</Kw> {path}
        </span>
        {json}
      </span>
    </a>
  )
}

export function ContactSection({ t, profile }: { t: Translate; profile: GithubProfile | null }) {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label={
            <>
              <Kw>await</Kw> fetch<Punct>(</Punct>
              <Str>{"'/api/contact'"}</Str>
              <Punct>)</Punct>
            </>
          }
          title={t('contact.title')}
          highlight=""
          subtitle={t('contact.subtitle')}
        />

        <div className="grid max-w-5xl gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-2xl border border-outline bg-card p-6 sm:p-8">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <p className="text-muted-foreground">{t('contact.links')}</p>
            <ul className="flex flex-col gap-4">
              <li>
                <GetCard
                  href={SOCIAL.linkedin}
                  label="LinkedIn"
                  path={LINKEDIN_PATH}
                  Icon={IconBrandLinkedin}
                />
              </li>
              <li>
                <GetCard
                  href={SOCIAL.github}
                  label="GitHub"
                  path={`api.github.com/users/${GITHUB_USER}`}
                  Icon={IconBrandGithub}
                  json={
                    profile && (
                      <>
                        <span className="mt-1 block">
                          <Punct>{'{'}</Punct>
                        </span>
                        <span className="block pl-3">
                          <Str>&quot;login&quot;</Str>
                          <Punct>:</Punct> <Str>&quot;{profile.login}&quot;</Str>
                          <Punct>,</Punct>
                        </span>
                        <span className="block pl-3">
                          <Str>&quot;public_repos&quot;</Str>
                          <Punct>:</Punct> <Kw>{profile.publicRepos}</Kw>
                        </span>
                        <span className="block">
                          <Punct>{'}'}</Punct>
                        </span>
                      </>
                    )
                  }
                />
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
