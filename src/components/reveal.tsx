'use client'

import { m } from 'framer-motion'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  x?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, x = 0, y = 20 }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </m.div>
  )
}
