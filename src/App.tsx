import React from 'react'
import Router from './router'
import Navigation from './pages/home/components/Navigation'

export default function App() {
  return (
    <div className="min-h-screen antialiased">
      <Navigation />
      <main>
        <Router />
      </main>
    </div>
  )
}
