export default function Loading() {
  return (
    <div className="fixed inset-0 z-[999] bg-navy-950 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-600 to-teal-600 flex items-center justify-center mx-auto mb-5 shadow-2xl">
          <span className="text-white font-bold text-xl" style={{ fontFamily: 'Georgia, serif' }}>SR</span>
        </div>
        <div className="flex items-center gap-2 justify-center">
          <div className="w-2 h-2 rounded-full bg-teal-400" style={{ animation: 'bounce 1.2s ease-in-out 0s infinite' }} />
          <div className="w-2 h-2 rounded-full bg-teal-400" style={{ animation: 'bounce 1.2s ease-in-out 0.2s infinite' }} />
          <div className="w-2 h-2 rounded-full bg-teal-400" style={{ animation: 'bounce 1.2s ease-in-out 0.4s infinite' }} />
        </div>
        <p className="text-white/40 text-sm mt-4">Loading...</p>
      </div>
    </div>
  )
}
