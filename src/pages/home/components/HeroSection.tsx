import React from 'react'
import AnimatedText from './AnimatedText'

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center section" style={{ backgroundImage: "linear-gradient(0deg, rgba(255,255,255,0.75), rgba(255,255,255,0.75)), url('/bg.jpg')", backgroundSize: 'cover' }}>
      <div className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-8">
        <div className="self-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Hi, I'm <span className="text-primary">Gauri Bakal</span></h1>
          <p className="text-lg text-slate-700 mb-4">Third-year IT student · web developer · ML enthusiast</p>
          <AnimatedText lines={[
            'React • TypeScript • Tailwind',
            'Machine Learning • Data Science',
            'Hackathons • Open Source'
          ]} />
          <div className="mt-6 flex gap-3">
            <a href="C:\Users\user\Desktop\Gauri_Portfolio\portfolio\public\general_resume_Gauri.pdf" className="inline-block px-5 py-2 bg-primary text-white rounded-lg">Download Resume</a>
            <a href="#contact" className="inline-block px-5 py-2 border rounded-lg">Contact Me</a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-2xl shadow-2xl overflow-hidden border-4 border-white">
            <img src="C:\Users\user\Desktop\Gauri_Portfolio\portfolio\public\image1.jpg" alt="profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
