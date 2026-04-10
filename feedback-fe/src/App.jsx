import { useState } from 'react'
import FeedbackForm from './components/FeedbackForm'
import FeedbackCard from './components/FeedbackCard'
import StatsBar from './components/StatsBar'
import FilterBar from './components/FilterBar'
import { useFeedback } from './hooks/useFeedback'

export default function App() {
  const [filters, setFilters] = useState({ category: 'all', rating: 'all' })

  const activeFilters = {
    ...(filters.category !== 'all' && { category: filters.category }),
    ...(filters.rating !== 'all' && { rating: filters.rating }),
  }

  const { feedbacks, stats, loading, error, submitFeedback } = useFeedback(activeFilters)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background grid decoration */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#7c6dff 1px, transparent 1px), linear-gradient(90deg, #7c6dff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow orbs */}
      <div className="fixed top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full bg-[#7c6dff]/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#22d3a4]/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-[#12121a] border border-[#2a2a3d] rounded-full px-4 py-1.5 text-xs font-display text-[#7c6dff] tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3a4] animate-pulse" />
            Open Feedback Board
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
            What do you{' '}
            <span className="text-gradient">think?</span>
          </h1>
          <p className="text-[#6b7280] text-base max-w-md mx-auto">
            Share your experience, report issues, or just say hi. All feedback is public and visible to everyone.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
          {/* Left — Feedback Form */}
          <div className="lg:sticky lg:top-8">
            <FeedbackForm onSubmit={submitFeedback} />
          </div>

          {/* Right — Feed */}
          <div>
            <StatsBar stats={stats} />

            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-[#6b7280]">
                Recent Feedback
              </h2>
              <span className="text-xs text-[#3a3a52]">
                {feedbacks.length} shown
              </span>
            </div>

            <FilterBar filters={filters} onChange={setFilters} />

            {loading && (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-5 animate-pulse">
                    <div className="flex gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-[#1a1a26]" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-[#1a1a26] rounded w-1/3" />
                        <div className="h-2 bg-[#1a1a26] rounded w-1/5" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-[#1a1a26] rounded w-full" />
                      <div className="h-3 bg-[#1a1a26] rounded w-4/5" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {error && (
              <div className="bg-[#2b0d0d] border border-red-500/30 text-red-400 rounded-2xl p-6 text-center">
                <p className="text-lg mb-1">⚠</p>
                <p className="text-sm">{error}</p>
                <p className="text-xs text-red-500/60 mt-1">Make sure the backend API is running.</p>
              </div>
            )}

            {!loading && !error && feedbacks.length === 0 && (
              <div className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-12 text-center">
                <p className="text-4xl mb-3">💬</p>
                <p className="text-white font-medium mb-1">No feedback yet</p>
                <p className="text-[#6b7280] text-sm">Be the first to share your thoughts!</p>
              </div>
            )}

            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {feedbacks.map((fb, i) => (
                  <FeedbackCard key={fb._id} feedback={fb} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-[#1a1a26] text-center">
          <p className="text-xs font-display text-[#3a3a52] tracking-widest uppercase">
            FeedbackSpace — Built with MERN Stack
          </p>
        </footer>
      </div>
    </div>
  )
}
