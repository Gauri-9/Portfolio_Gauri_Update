import { useEffect } from 'react'

export default function useRevealOnScroll(selector = '.reveal') {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(selector)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // optionally unobserve to avoid repeated triggers
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    items.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [selector])
}
