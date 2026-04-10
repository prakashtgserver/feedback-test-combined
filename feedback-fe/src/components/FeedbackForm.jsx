import { useState } from 'react'
import StarRating from './StarRating'

const CATEGORIES = ['general', 'bug', 'feature', 'praise', 'other']
const CATEGORY_ICONS = {
  general: '💬',
  bug: '🐛',
  feature: '✨',
  praise: '🎉',
  other: '📝',
}

export default function FeedbackForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    rating: 0,
    category: 'general',
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.rating) return setError('Please select a rating')
    if (form.message.length < 10) return setError('Message must be at least 10 characters')

    setError(null)
    setSubmitting(true)
    try {
      await onSubmit(form)
      setSuccess(true)
      setForm({ name: '', email: '', message: '', rating: 0, category: 'general' })
      setTimeout(() => setSuccess(false), 4000)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-6 md:p-8 card-glow">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-white mb-1">Share Your Thoughts</h2>
        <p className="text-[#6b7280] text-sm">Your feedback helps us improve.</p>
      </div>

      {success && (
        <div className="mb-5 flex items-center gap-3 bg-[#0d2b22] border border-[#22d3a4]/30 text-[#22d3a4] rounded-xl px-4 py-3 text-sm animate-fade-up">
          <span className="text-lg">✓</span>
          <span>Feedback submitted! Thank you.</span>
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-center gap-3 bg-[#2b0d0d] border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">
          <span className="text-lg">⚠</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-xs font-display uppercase tracking-widest text-[#6b7280] mb-2">
            Name <span className="text-[#7c6dff]">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={80}
            placeholder="Your name"
            className="w-full bg-[#1a1a26] border border-[#2a2a3d] text-white placeholder-[#3a3a52] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7c6dff] focus:ring-1 focus:ring-[#7c6dff]/30 transition-all"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-display uppercase tracking-widest text-[#6b7280] mb-2">
            Email <span className="text-[#3a3a52]">(optional)</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full bg-[#1a1a26] border border-[#2a2a3d] text-white placeholder-[#3a3a52] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7c6dff] focus:ring-1 focus:ring-[#7c6dff]/30 transition-all"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-display uppercase tracking-widest text-[#6b7280] mb-2">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setForm((p) => ({ ...p, category: cat }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-150 border
                  ${form.category === cat
                    ? 'bg-[#7c6dff]/20 border-[#7c6dff] text-[#a89cff]'
                    : 'bg-[#1a1a26] border-[#2a2a3d] text-[#6b7280] hover:border-[#3a3a52] hover:text-white'
                  }`}
              >
                {CATEGORY_ICONS[cat]} {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-xs font-display uppercase tracking-widest text-[#6b7280] mb-2">
            Rating <span className="text-[#7c6dff]">*</span>
          </label>
          <StarRating value={form.rating} onChange={(r) => setForm((p) => ({ ...p, rating: r }))} size="lg" />
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-display uppercase tracking-widest text-[#6b7280] mb-2">
            Message <span className="text-[#7c6dff]">*</span>
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={1000}
            rows={4}
            placeholder="Tell us what you think..."
            className="w-full bg-[#1a1a26] border border-[#2a2a3d] text-white placeholder-[#3a3a52] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7c6dff] focus:ring-1 focus:ring-[#7c6dff]/30 transition-all resize-none"
          />
          <p className="text-right text-xs text-[#3a3a52] mt-1">{form.message.length}/1000</p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#7c6dff] hover:bg-[#6b5ce7] disabled:opacity-50 disabled:cursor-not-allowed text-white font-display font-bold text-sm uppercase tracking-widest py-3.5 rounded-xl transition-all duration-200 glow-accent hover:glow-accent"
        >
          {submitting ? 'Submitting...' : 'Submit Feedback →'}
        </button>
      </form>
    </div>
  )
}
