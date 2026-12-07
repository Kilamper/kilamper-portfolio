import type { Translate } from '@/i18n/dictionaries'

export function Footer({ t }: { t: Translate }) {
  return (
    <footer className="border-t border-outline bg-background/50 px-6 py-8">
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-sm text-muted-foreground">{t('footer.builtby')}</p>
        <p className="mt-2 font-mono text-xs text-muted-foreground/70">{t('footer.rights')}</p>
      </div>
    </footer>
  )
}
