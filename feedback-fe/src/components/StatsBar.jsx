export default function StatsBar({ stats }) {
  if (!stats) return null

  const { total, averageRating, byCategory } = stats

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-4 card-glow">
        <p className="text-xs font-display uppercase tracking-widest text-[#6b7280] mb-1">Total</p>
        <p className="text-3xl font-display font-bold text-gradient">{total}</p>
        <p className="text-xs text-[#6b7280] mt-0.5">responses</p>
      </div>
      <div className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-4 card-glow">
        <p className="text-xs font-display uppercase tracking-widest text-[#6b7280] mb-1">Rating</p>
        <p className="text-3xl font-display font-bold text-yellow-400">{averageRating}</p>
        <p className="text-xs text-[#6b7280] mt-0.5">avg out of 5</p>
      </div>
      <div className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-4 card-glow">
        <p className="text-xs font-display uppercase tracking-widest text-[#6b7280] mb-1">Praise</p>
        <p className="text-3xl font-display font-bold text-[#22d3a4]">{byCategory?.praise || 0}</p>
        <p className="text-xs text-[#6b7280] mt-0.5">🎉 happy users</p>
      </div>
      <div className="bg-[#12121a] border border-[#2a2a3d] rounded-2xl p-4 card-glow">
        <p className="text-xs font-display uppercase tracking-widest text-[#6b7280] mb-1">Bugs</p>
        <p className="text-3xl font-display font-bold text-red-400">{byCategory?.bug || 0}</p>
        <p className="text-xs text-[#6b7280] mt-0.5">🐛 reported</p>
      </div>
    </div>
  )
}
