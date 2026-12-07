'use client'

import { useEffect, useState } from 'react'

export function LocalClock({ timeZone = 'Atlantic/Canary' }: { timeZone?: string }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone,
    })
    const tick = () => setTime(format.format(new Date()))

    tick()
    const id = window.setInterval(tick, 30000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return (
    <span suppressHydrationWarning className="tabular-nums">
      {time || '--:--'}
    </span>
  )
}
