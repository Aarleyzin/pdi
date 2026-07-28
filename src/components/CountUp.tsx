import { useEffect, useRef, useState } from 'react'

type Props = {
  end: number
  duration?: number
  suffix?: string
  delay?: number
}

export default function CountUp({ end, duration = 1200, suffix = '', delay = 0 }: Props) {
  const [val, setVal] = useState(0)
  const raf = useRef<number | undefined>(undefined)

  useEffect(() => {
    let start: number | null = null
    const startAt = performance.now() + delay

    const tick = (now: number) => {
      if (now < startAt) {
        raf.current = requestAnimationFrame(tick)
        return
      }
      if (start === null) start = now
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      setVal(Math.round(eased * end))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }

    raf.current = requestAnimationFrame(tick)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [end, duration, delay])

  return (
    <>
      {val}
      {suffix}
    </>
  )
}
