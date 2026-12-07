import { Reveal } from './reveal'

interface SectionHeadingProps {
  label: React.ReactNode
  title: string
  highlight: string
  subtitle?: string
}

export function SectionHeading({ label, title, highlight, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p aria-hidden="true" className="font-mono text-sm text-foreground/80 mb-3">
        {label}
      </p>
      <h2 className="text-4xl lg:text-5xl tracking-tight text-foreground mb-4">
        {title} <span className="text-primary">{highlight}</span>
      </h2>
      {subtitle && <p className="text-muted-foreground text-lg">{subtitle}</p>}
    </Reveal>
  )
}
