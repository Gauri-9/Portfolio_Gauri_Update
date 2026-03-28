import React from 'react'

export default function AchievementsSection() {
  const items = [
    { title: 'Flipkart Grid 6.0 — Stage 1 Completed', desc: 'Advanced problem solving and competition experience.' },
    { title: 'Cohort 8 EduSkill Completed', desc: 'Completed full stack & applied skills training.' },
    { title: 'Hackathon: Code My Ride', desc: "Cab booking project focused on girls' safety." }
  ]

  return (
    <section id="achievements" className="py-20 section">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <h2 className="text-3xl font-bold mb-6">Achievements</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {items.map((it) => (
            <div key={it.title} className="p-4 bg-white rounded-lg shadow">
              <h4 className="font-semibold">{it.title}</h4>
              <p className="text-sm mt-2 text-slate-700">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
