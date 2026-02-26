import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section className="bg-navy-900 rounded-2xl p-10 text-center my-16">
      <div className="max-w-xl mx-auto">
        <div className="w-14 h-14 bg-gold-500 rounded-2xl flex items-center justify-center text-navy-900 font-bold text-2xl font-serif mx-auto mb-5">
          S
        </div>
        <h2 className="font-serif font-bold text-3xl text-white mb-3">
          Get the Smart Shield Briefing
        </h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          Weekly digest of the best security reviews, buying guides, and expert tips.
          No spam — unsubscribe any time.
        </p>

        {submitted ? (
          <div className="bg-green-900/40 border border-green-700 rounded-xl px-6 py-4 text-green-400 font-semibold">
            You're subscribed! Welcome to The Smart Shield community.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-navy-800 text-white placeholder-slate-500 rounded-xl px-5 py-3 border border-navy-700 focus:outline-none focus:border-gold-500 text-sm"
            />
            <button
              type="submit"
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold rounded-xl px-8 py-3 text-sm transition-colors whitespace-nowrap"
            >
              Subscribe Free
            </button>
          </form>
        )}
        <p className="text-xs text-slate-600 mt-4">Sent every Tuesday. Read in 5 minutes or less.</p>
      </div>
    </section>
  )
}
