import { useMemo } from 'react'

type Star = {
  top: number
  left: number
  size: number
  min: number
  max: number
  dur: number
  delay: number
  glow: boolean
}

function makeStars(count: number): Star[] {
  const rand = (min: number, max: number) => min + Math.random() * (max - min)
  return Array.from({ length: count }, () => {
    const glow = Math.random() > 0.55
    return {
      top: rand(0, 100),
      left: rand(0, 100),
      size: rand(1, 3),
      min: rand(0.15, 0.4),
      max: rand(0.6, 1),
      dur: rand(2.5, 6),
      delay: rand(0, 5),
      glow,
    }
  })
}

export default function Stars({ count = 90 }: { count?: number }) {
  const stars = useMemo(() => makeStars(count), [count])

  return (
    <div className="stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            boxShadow: s.glow ? '0 0 4px rgba(255,255,255,.6)' : 'none',
            // custom props consumed by the CSS animation
            ['--min' as string]: s.min,
            ['--max' as string]: s.max,
            ['--dur' as string]: `${s.dur}s`,
            ['--delay' as string]: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
