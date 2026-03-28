import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl text-center">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="mt-4 text-lg">Page not found.</p>
        <Link to="/" className="mt-6 inline-block px-6 py-2 bg-primary text-white rounded-lg">Go Home</Link>
      </div>
    </div>
  )
}
