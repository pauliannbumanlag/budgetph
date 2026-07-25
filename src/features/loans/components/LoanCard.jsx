import { useNavigate } from 'react-router-dom'
import { Edit2, Trash2, ChevronRight } from 'lucide-react'
import ProgressBar from '../../../components/ui/ProgressBar'
import { formatPeso } from '../../../utils/currency'

function LoanCard({ loan, onEdit, onDelete }) {
  const navigate = useNavigate()
  const { summary } = loan

  if (!summary) return null

  const progressColor = summary.percentPaid >= 100
    ? 'bg-green-500'
    : summary.percentPaid >= 50
    ? 'bg-primary-500'
    : 'bg-amber-500'

  return (
    <div className="card">
      {/* Top: name + actions */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{loan.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {loan.termMonths} months · {loan.interestRate}% flat
          </p>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => onEdit(loan)}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500
                       hover:text-primary-600 transition-colors"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => onDelete(loan)}
            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500
                       hover:text-red-600 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Balance + progress */}
      <div className="flex items-end justify-between mb-2">
        <div>
          <p className="text-xs text-gray-500">Remaining</p>
          <p className="text-xl font-bold text-gray-900">
            {formatPeso(summary.remainingBalance)}
          </p>
        </div>
        <p className="text-sm font-medium text-gray-500">
          {summary.percentPaid.toFixed(0)}% paid
        </p>
      </div>

      <ProgressBar
        percent={summary.percentPaid}
        colorClass={progressColor}
      />

      {/* Stats row */}
      <div className="flex gap-4 mt-3 pt-3 border-t text-xs text-gray-500">
        <span>{summary.paymentsMade} payments made</span>
        <span>{summary.paymentsRemaining} remaining</span>
        <button
          onClick={() => navigate(`/loans/${loan.id}`)}
          className="ml-auto flex items-center gap-1 text-primary-600
                     font-medium hover:underline"
        >
          View Schedule
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  )
}

export default LoanCard