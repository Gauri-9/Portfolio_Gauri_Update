import React, { useState } from 'react'

type FormState = { name: string; email: string; message: string }

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')
  const [error, setError] = useState('')

  function validate() {
    if (!form.name.trim()) return 'Name is required'
    if (!form.email.includes('@')) return 'Provide a valid email'
    if (form.message.trim().length < 10) return 'Message should be at least 10 characters'
    return null
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const v = validate()
    if (v) {
      setError(v)
      return
    }
    setError('')
    setStatus('sending')
    try {
      // Example: integrate Netlify forms / Email API here.
      // For now just simulate success:
      await new Promise((r) => setTimeout(r, 900))
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError('Failed to send. Try again later.')
    }
  }

  return (
    <section id="contact" className="py-20 section">
      <div className="max-w-3xl mx-auto px-6 reveal">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-slate-700 mb-4">Have a project or internship opportunity? Send a message — I usually reply within a few days.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full border rounded p-2" />
          </div>

          <div>
            <label className="block text-sm">Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full border rounded p-2" />
          </div>

          <div>
            <label className="block text-sm">Message</label>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full border rounded p-2 min-h-[120px]" />
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}
          <div>
            <button type="submit" className="px-5 py-2 bg-primary text-white rounded" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'sent' && <span className="ml-3 text-green-600">Message sent ✅</span>}
          </div>
        </form>
      </div>
    </section>
  )
}
