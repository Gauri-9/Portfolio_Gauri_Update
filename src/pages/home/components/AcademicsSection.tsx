import React from 'react'

export default function AcademicsSection() {
  return (
    <section id="academics" className="py-20 section">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <h2 className="text-3xl font-bold mb-4">Academics</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="font-semibold">Bachelor of Engineering</h3>
            <p className="text-sm">Information Technology — Sipna College, Amravati</p>
            <p className="text-sm mt-2">Year: 3rd year</p>
          </div>

          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="font-semibold">Other achievements</h3>
            <ul className="text-sm mt-2 list-disc list-inside">
              <li>GATE Qualified</li>
              <li>College topper</li>
              <li>LPF Scholar</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
