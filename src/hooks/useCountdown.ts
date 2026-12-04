import { useEffect, useState } from 'react'

export interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

export function getCountdownParts(deadline: number, now: number): CountdownParts {
  const ms = Math.max(0, deadline - now)
  const total = Math.floor(ms / 1000)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    expired: ms <= 0,
  }
}

/** Counts down to a fixed timestamp (so a refresh never restarts it) and stops at zero. */
export function useCountdown(deadlineIso: string): CountdownParts {
  const deadline = new Date(deadlineIso).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (Date.now() >= deadline) return
    let interval: ReturnType<typeof setInterval> | undefined
    // Align ticks to the wall-clock second.
    const align = setTimeout(() => {
      setNow(Date.now())
      interval = setInterval(() => {
        const t = Date.now()
        setNow(t)
        if (t >= deadline && interval) clearInterval(interval)
      }, 1000)
    }, 1000 - (Date.now() % 1000))
    return () => {
      clearTimeout(align)
      if (interval) clearInterval(interval)
    }
  }, [deadline])

  return getCountdownParts(deadline, now)
}
