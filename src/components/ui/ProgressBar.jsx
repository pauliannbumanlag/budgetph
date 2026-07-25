function ProgressBar({ percent, colorClass = 'bg-primary-500' }) {
  const clamped = Math.min(100, Math.max(0, percent))

  return (
    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
      <div
        className={`h-2 rounded-full transition-all duration-500 ${colorClass}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}

export default ProgressBar