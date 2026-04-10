const CATEGORIES = ['all', 'general', 'bug', 'feature', 'praise', 'other']
const RATINGS = ['all', '5', '4', '3', '2', '1']

export default function FilterBar({ filters, onChange }) {
  return (
    <div className="flex flex-wrap gap-3 items-center mb-6">
      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onChange({ ...filters, category: cat })}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border
              ${filters.category === cat
                ? 'bg-[#7c6dff]/20 border-[#7c6dff] text-[#a89cff]'
                : 'bg-[#12121a] border-[#2a2a3d] text-[#6b7280] hover:text-white hover:border-[#3a3a52]'
              }`}
          >
            {cat === 'all' ? '✦ All' : cat}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="hidden md:block w-px h-5 bg-[#2a2a3d]" />

      {/* Rating filter */}
      <div className="flex gap-1.5 items-center">
        <span className="text-xs text-[#3a3a52] font-display">★</span>
        {RATINGS.map((r) => (
          <button
            key={r}
            onClick={() => onChange({ ...filters, rating: r })}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border
              ${filters.rating === r
                ? 'bg-yellow-400/10 border-yellow-400/40 text-yellow-400'
                : 'bg-[#12121a] border-[#2a2a3d] text-[#6b7280] hover:text-white hover:border-[#3a3a52]'
              }`}
          >
            {r === 'all' ? 'All' : `${r}★`}
          </button>
        ))}
      </div>
    </div>
  )
}
