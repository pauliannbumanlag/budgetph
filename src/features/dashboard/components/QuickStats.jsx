import { formatPeso } from '../../../utils/currency'

function StatPill({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2 border-b
                    last:border-b-0">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-sm font-semibold text-gray-900">{value}</span>
    </div>
  )
}

function QuickStats({ monthlyBillsTotal, activeBillsCount, totalLoanBalance }) {
  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-2">
        Quick Stats
      </h2>
      <StatPill
        label="Monthly Bills Commitment"
        value={formatPeso(monthlyBillsTotal)}
      />
      <StatPill
        label="Active Bills"
        value={`${activeBillsCount} bills`}
      />
      <StatPill
        label="Total Loan Balance"
        value={formatPeso(totalLoanBalance)}
      />
    </div>
  )
}

export default QuickStats