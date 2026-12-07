const symbols = [
  { char: '</>', className: 'top-20 left-[15%] text-6xl', delay: '0s', max: 0.07 },
  { char: '{ }', className: 'top-1/3 right-[10%] text-5xl', delay: '3s', max: 0.08 },
  { char: '=>', className: 'bottom-1/4 left-[20%] text-4xl', delay: '1s', max: 0.07 },
  { char: '()', className: 'top-2/3 right-[25%] text-7xl', delay: '2s', max: 0.08 },
  { char: '[ ]', className: 'top-[15%] right-[35%] text-3xl', delay: '5s', max: 0.07 },
]

export function BackgroundPattern() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, var(--primary) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary-darker/15 to-primary-dark/5 blur-3xl" />
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-primary/10 to-primary-darker/5 blur-3xl" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-primary-dark/5 blur-3xl" />

      {symbols.map(({ char, className, delay, max }) => (
        <span
          key={char}
          className={`float-slow absolute font-mono text-primary ${className}`}
          style={
            {
              animationDelay: delay,
              '--float-min': 0.03,
              '--float-max': max,
              opacity: 0.03,
            } as React.CSSProperties
          }
        >
          {char}
        </span>
      ))}
    </div>
  )
}
