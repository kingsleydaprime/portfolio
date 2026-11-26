'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, Send } from 'lucide-react'

const TOPICS = [
  { key: 'hire', label: 'Hire me', prompt: 'Tell me about the role and the team.' },
  { key: 'freelance', label: 'Freelance project', prompt: 'What are we building, and by when?' },
  { key: 'collaboration', label: 'Collaboration', prompt: 'What do you have in mind?' },
  { key: 'podcast', label: 'Podcast guest', prompt: 'What conversation should we have on the show?' },
  { key: 'kaizen', label: 'Kaizen Project', prompt: 'Attend, volunteer, partner or support? Tell me a little about you.' },
  { key: 'hello', label: 'Just talk', prompt: "What's on your mind?" },
]

export default function ContactForm() {
  const params = useSearchParams()
  const initial = Math.max(0, TOPICS.findIndex((t) => t.key === params.get('topic')))
  const [topic, setTopic] = useState(initial)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          topic: TOPICS[topic].label,
          message: `Topic: ${TOPICS[topic].label}\n\n${formData.message}`,
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setError('Something went wrong. Please try again or email me directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="rounded-[28px] bg-[var(--color-card)] p-2.5 text-[var(--color-text)] shadow-[0_40px_80px_-40px_oklch(0_0_0/.6)]">
      {submitted ? (
        <div className="flex flex-col items-center gap-3 rounded-[18px] border border-[var(--color-line)] p-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)]"><Send size={24} strokeWidth={1.75} /></span>
          <p className="font-heading text-2xl font-bold">Message sent.</p>
          <p className="text-[var(--color-text-muted)]">Thanks for reaching out. I&apos;ll get back to you shortly.</p>
          <button type="button" onClick={() => setSubmitted(false)} className="btn btn-ghost mt-2">Send another</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-[18px] border border-[var(--color-line)] p-6 md:p-7">
          <p className="font-heading text-[26px] font-bold">Send a message</p>
          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2.5 text-[13px] font-semibold">What&apos;s this about?</legend>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t, i) => (
                <button key={t.key} type="button" aria-pressed={topic === i} onClick={() => setTopic(i)} className="chip">{t.label}</button>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" autoComplete="name" placeholder="Your name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" autoComplete="email" placeholder="you@example.com" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={6} placeholder={TOPICS[topic].prompt} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="resize-y" />
          </div>
          {error && <p role="alert" className="text-sm text-[oklch(0.5_0.18_28)]">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[var(--color-text-muted)]">Prefer a call? Ask for one in the message.</span>
            <button type="submit" disabled={submitting} className="btn btn-navy disabled:opacity-60">
              {submitting ? 'Sending…' : 'Send message'}
              <span className="swap">
                <ArrowRight size={18} strokeWidth={2} className="swap-a" />
                <Send size={18} strokeWidth={2} className="swap-b" />
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
