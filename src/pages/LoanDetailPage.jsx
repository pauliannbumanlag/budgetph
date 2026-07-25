import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLoanDetail } from '../features/loans/hooks/useLoanDetail'
import PaymentRow from '../features/loans/components/PaymentRow'
import ProgressBar from '../components/ui/ProgressBar'
import { formatPeso } from '../utils/currency'

function SummaryCard({ label, value }) {
  return (
    <div className="card text-center p-3">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="font-bold text-gray-900">{value}</p>
    </div>
  )
}

function LoanDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    loan,
    summary,
    paymentsWithBalance,
    estimatedCompletionDate,
    updatePaymentStatus,
  } = useLoanDetail(id)

  if (!loan) {
    return (
      <div className="p-4 text-center py-16">
        <p className="text-gray-500">Loan not found</p>
        <button className="btn-primary mt-4"
                onClick={() => navigate('/loans')}>
          Back to Loans
        </button>
      </div>
    )
  }

  return (
    <div className="p-4 max-w-lg mx-auto">

      {/* Back button + title */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => navigate('/loans')}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{loan.name}</h1>
          <p className="text-sm text-gray-500">
            {loan.termMonths} months · {loan.interestRate}% flat interest
          </p>
        </div>
      </div>

      {/* Progress */}
      {summary && (
        <div className="card mb-4">
          <div className="flex justify-between mb-2">
            <p className="text-sm text-gray-600">
              {formatPeso(summary.totalPaid)} paid
            </p>
            <p className="text-sm font-semibold text-gray-900">
              {summary.percentPaid.toFixed(1)}%
            </p>
          </div>
          <ProgressBar percent={summary.percentPaid} />
          <p className="text-xs text-gray-500 mt-2">
            {formatPeso(summary.remainingBalance)} remaining of{' '}
            {formatPeso(summary.totalRepayable)}
          </p>
        </div>
      )}

      {/* Summary cards */}
      {summary && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          <SummaryCard
            label="Monthly Payment"
            value={formatPeso(loan.monthlyPayment)}
          />
          <SummaryCard
            label="Per Cutoff"
            value={formatPeso(loan.cutoffPayment)}
          />
          <SummaryCard
            label="Payments Made"
            value={summary.paymentsMade}
          />
          <SummaryCard
            label="Est. Completion"
            value={estimatedCompletionDate}
          />
        </div>
      )}

      {/* Payment schedule */}
      <div className="card p-0 overflow-hidden">
        <div className="px-4 py-3 border-b bg-gray-50">
          <h2 className="text-sm font-semibold text-gray-700">
            Payment Schedule
          </h2>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {paymentsWithBalance.map((payment) => (
            <PaymentRow
              key={payment.id}
              payment={payment}
              onUpdateStatus={updatePaymentStatus}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default LoanDetailPage