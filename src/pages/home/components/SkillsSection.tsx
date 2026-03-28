import React from 'react'

const skills = [
  { name: 'React', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Tailwind CSS', level: 82 },
  { name: 'Python', level: 75 },
  { name: 'Machine Learning', level: 70 }
]

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 section">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="space-y-4">
          {skills.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between mb-1">
                <span className="font-medium">{s.name}</span>
                <span className="text-sm text-slate-600">{s.level}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div className="h-3 rounded-full" style={{ width: `${s.level}%`, background: 'linear-gradient(90deg,#7c3aed,#06b6d4)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
