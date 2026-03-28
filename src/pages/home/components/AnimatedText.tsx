import React, { useEffect, useState } from 'react'

type Props = { lines: string[]; speed?: number }

export default function AnimatedText({ lines, speed = 80 }: Props) {
  const [index, setIndex] = useState(0)
  const [display, setDisplay] = useState('')

  useEffect(() => {
    let mounted = true
    let charIndex = 0
    const line = lines[index]
    setDisplay('')
    const interval = setInterval(() => {
      if (!mounted) return
      charIndex++
      setDisplay(line.slice(0, charIndex))
      if (charIndex >= line.length) {
        clearInterval(interval)
        setTimeout(() => {
          if (!mounted) return
          setIndex((i) => (i + 1) % lines.length)
        }, 1200)
      }
    }, speed)

    return () => {
      mounted = false
      clearInterval(interval)
    }
  }, [index, lines, speed])

  return <span className="font-medium text-xl">{display}<span className="blink">|</span></span>
}
