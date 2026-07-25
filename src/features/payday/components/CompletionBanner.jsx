function CompletionBanner({ totalPaid }) {
  return (
    <div className="card bg-green-50 border-green-200 text-center py-6">
      <p className="text-3xl mb-2">🎉</p>
      <p className="font-bold text-green-800 text-lg">
        All bills paid!
      </p>
      <p className="text-sm text-green-700 mt-1">
        Great job, Paula! You've cleared all bills for this cutoff.
      </p>
    </div>
  )
}

export default CompletionBanner