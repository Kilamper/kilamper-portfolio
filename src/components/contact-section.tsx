import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react'
import type { Translate } from '@/i18n/dictionaries'
import { SOCIAL } from '@/lib/site'
import { ContactForm } from './contact-form'
import { Kw, Punct } from './code-text'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const links = [
  { href: SOCIAL.linkedin, label: 'LinkedIn', Icon: IconBrandLinkedin },
  { href: SOCIAL.github, label: 'GitHub', Icon: IconBrandGithub },
] as const

export function ContactSection({ t }: { t: Translate }) {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label={
            <>
              contact<Punct>.</Punct>
              <Kw>send</Kw>
              <Punct>()</Punct>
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

          <Reveal delay={0.1} className="space-y-4">
            <p className="text-muted-foreground">{t('contact.links')}</p>
            <ul className="space-y-3">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-outline bg-card p-4 text-foreground transition-colors duration-300 hover:border-primary-darker hover:text-primary"
                  >
                    <Icon className="h-6 w-6 text-primary" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
