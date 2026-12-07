// Tiny helpers to colour decorative code snippets with the theme tokens
type Props = { children: React.ReactNode }

export const Kw = ({ children }: Props) => <span className="text-primary">{children}</span>
export const Str = ({ children }: Props) => <span className="text-accent">{children}</span>
export const Punct = ({ children }: Props) => (
  <span className="text-muted-foreground">{children}</span>
)
