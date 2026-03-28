import React from 'react'

export default function AboutSection() {
  return (
    <section id="about" className="py-20 section">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <h2 className="text-3xl font-bold mb-4">About</h2>
        <p className="text-slate-700 leading-relaxed">
          I am Gauri Sunil Bakal, a third-year Information Technology student at Sipna College, Amravati. I enjoy building clean web UIs and exploring
          machine learning applications that solve real-life problems (e.g., farmer suicide prediction, plant disease detection).
        </p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold">Contact</h3>
            <p className="text-sm">Email: <a href="mailto:gauri@example.com" className="text-primary">gauri@example.com</a></p>
            <p className="text-sm">Location: Amravati, India</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold">Quick facts</h3>
            <ul className="text-sm mt-2 space-y-1">
              <li>College topper & LPF scholar</li>
              <li>Hackathon participant (Flipkart Grid, Smart India Hackathon)</li>
              <li>Languages: Java, C, Python, TypeScript</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
