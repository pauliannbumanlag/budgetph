import { useNavigate } from 'react-router-dom'
import ProgressBar from '../../../components/ui/ProgressBar'
import { formatPeso } from '../../../utils/currency'

function LoanOverviewList({ loansSummary }) {
  const navigate = useNavigate()

  if (loansSummary.length === 0) {
    return (
      <div className="card text-center py-6">
        <p className="text-sm text-gray-500">No loans tracked yet</p>
      </div>
    )
  }

  return (
    <div className="card p-0 overflow-hidden">
      <div className="px-4 py-3 border-b bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-700">
          Loan Overview
        </h2>
      </div>
      {loansSummary.map(({ loan, remainingBalance, percentPaid }) => (
        <button
          key={loan.id}
          onClick={() => navigate(`/loans/${loan.id}`)}
          className="w-full flex items-center gap-3 px-4 py-3
                     border-b last:border-b-0 hover:bg-gray-50
                     transition-colors text-left"
        >
          <div className="flex-1 min-w-0">
            <div className="flex justify-between mb-1">
              <p className="text-sm font-medium text-gray-900 truncate">
                {loan.name}
              </p>
              <p className="text-sm font-semibold text-gray-900 shrink-0 ml-2">
                {formatPeso(remainingBalance)}
              </p>
            </div>
            <ProgressBar
              percent={percentPaid}
              colorClass={percentPaid >= 100 ? 'bg-green-500' : 'bg-primary-500'}
            />
          </div>
        </button>
      ))}
    </div>
  )
}

export default LoanOverviewList