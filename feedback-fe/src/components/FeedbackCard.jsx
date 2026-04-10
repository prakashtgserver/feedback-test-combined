import StarRating from './StarRating'

const CATEGORY_COLORS = {
  general: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  bug: 'text-red-400 bg-red-400/10 border-red-400/20',
  feature: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  praise: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  other: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
}

const CATEGORY_ICONS = {
  general: '💬',
  bug: '🐛',
  feature: '✨',
  praise: '🎉',
  other: '📝',
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('')
}

const AVATAR_COLORS = [
  'from-violet-500 to-purple-700',
  'from-blue-500 to-cyan-600',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-pink-700',
  'from-amber-500 to-orange-600',
]

function getAvatarColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export default function FeedbackCard({ feedback, index }) {
  const { name, message, rating, category, createdAt } = feedback
  const delay = `${(index % 10) * 60}ms`

  return (
    <div
      className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-5 card-glow animate-fade-up hover:border-[#3a3a52] transition-all duration-200"
      style={{ animationDelay: delay, animationFillMode: 'both', opacity: 0 }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${getAvatarColor(name)} flex items-center justify-center text-white text-xs font-display font-bold flex-shrink-0`}>
            {getInitials(name)}
          </div>
          <div>
            <p className="font-medium text-white text-sm leading-tight">{name}</p>
            <p className="text-[#3a3a52] text-xs mt-0.5">{timeAgo(createdAt)}</p>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-lg border capitalize font-medium flex-shrink-0 ${CATEGORY_COLORS[category]}`}>
          {CATEGORY_ICONS[category]} {category}
        </span>
      </div>

      <StarRating value={rating} readonly size="sm" />

      <p className="text-[#b0b0c8] text-sm leading-relaxed mt-3 line-clamp-4">{message}</p>
    </div>
  )
}
