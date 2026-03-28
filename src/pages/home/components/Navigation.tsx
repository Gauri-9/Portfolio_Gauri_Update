import React, { useEffect, useState } from 'react'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'academics', label: 'Academics' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' }
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const found = sections.find((s) => {
        const el = document.getElementById(s.id)
        if (!el) return false
        const top = el.getBoundingClientRect().top
        return top <= 120 && top > -el.clientHeight + 120
      })
      setActive(found?.id ?? 'home')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id: string) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="fixed w-full z-40 top-0 left-0 bg-white/70 backdrop-blur-md border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="font-semibold text-lg">Gauri Bakal</div>
        <div className="hidden md:flex gap-6">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => handleNav(s.id)}
              className={`py-1 px-2 rounded ${active === s.id ? 'text-primary font-semibold' : 'text-slate-700'}`}
            >
              {s.label}
            </button>
          ))}
          <a href="/resume.pdf" className="ml-4 px-3 py-1 border rounded">Resume</a>
        </div>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col px-4 py-3 gap-3">
            {sections.map((s) => (
              <button key={s.id} onClick={() => handleNav(s.id)} className="text-left py-2">
                {s.label}
              </button>
            ))}
            <a href="/resume.pdf" className="py-2">Resume</a>
          </div>
        </div>
      )}
    </nav>
  )
}
