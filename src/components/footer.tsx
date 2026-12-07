import type { Translate } from '@/i18n/dictionaries'
import { Kw, Punct, Str } from './code-text'

export function Footer({ t }: { t: Translate }) {
  return (
    <footer className="border-t border-outline bg-background/50 px-6 py-8">
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-sm text-muted-foreground">{t('footer.builtby')}</p>
        <p className="mt-2 font-mono text-xs text-muted-foreground/70">{t('footer.rights')}</p>
        <p aria-hidden="true" className="mt-3 font-mono text-xs text-muted-foreground">
          <Kw>console</Kw>
          <Punct>.</Punct>log<Punct>(</Punct>
          <Str>{`'${t('footer.log')}'`}</Str>
          <Punct>)</Punct>
        </p>
      </div>
    </footer>
  )
}
