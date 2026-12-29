import React, { useEffect, useState } from 'react'

interface OdometerCounterProps {
  start: number
  end: number
  prefix?: string
  suffix?: string
  duration?: number
  active: boolean
  runKey?: number
  className?: string
}

/**
 * Matches the reference video's vertical motion-blur digit counter (frame 04_reliable_mid.png).
 * Eases rapidly through intermediate values with subtle vertical blur while spinning,
 * then locks crisply onto the final formatted value.
 */
export const OdometerCounter: React.FC<OdometerCounterProps> = ({
  start,
  end,
  prefix = '',
  suffix = '',
  duration = 1050,
  active,
  runKey = 0,
  className = '',
}) => {
  const [value, setValue] = useState(active ? start : end)
  const [spinning, setSpinning] = useState(false)

  useEffect(() => {
    if (!active) {
      setValue(start)
      setSpinning(false)
      return
    }

    let raf = 0
    const t0 = performance.now()
    setSpinning(true)

    const tick = (now: number) => {
      const elapsed = now - t0
      const p = Math.min(1, elapsed / duration)
      // Cubic ease-out matching After Effects keyframe curve
      const eased = 1 - Math.pow(1 - p, 3.2)
      const current = Math.round(start + (end - start) * eased)
      setValue(current)

      if (p < 0.78) {
        setSpinning(true)
      } else {
        setSpinning(false)
      }

      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setValue(end)
        setSpinning(false)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, start, end, duration, runKey])

  const formatted = value.toLocaleString('en-US')

  return (
    <span
      className={`inline-block tabular-nums transition-[filter,transform] duration-150 ${
        spinning ? 'blur-[0.65px] -translate-y-[0.5px]' : 'blur-0 translate-y-0'
      } ${className}`}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
