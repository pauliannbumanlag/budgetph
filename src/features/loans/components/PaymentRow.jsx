import { format, isPast, isToday } from 'date-fns'
import { formatPeso } from '../../../utils/currency'
import { PAYMENT_STATUS } from '../../../constants'

const statusConfig = {
  [PAYMENT_STATUS.PAID]: {
    icon: '✅',
    label: 'Paid',
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
  },
  [PAYMENT_STATUS.PENDING]: {
    icon: '⏳',
    label: 'Pending',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
  [PAYMENT_STATUS.SKIPPED]: {
    icon: '❌',
    label: 'Skipped',
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
  },
}

function PaymentRow({ payment, onUpdateStatus }) {
  const config = statusConfig[payment.status]
  const date = new Date(payment.paymentDate)
  const isOverdue = isPast(date) &&
    !isToday(date) &&
    payment.status === PAYMENT_STATUS.PENDING

  function handleStatusChange(e) {
    const newStatus = e.target.value
    onUpdateStatus(payment.id, newStatus)
  }

  return (
    <div className={`
      flex items-center gap-3 p-3 border-b last:border-b-0
      ${isOverdue ? 'bg-red-50' : ''}
    `}>

      {/* Date */}
      <div className="w-20 shrink-0">
        <p className="text-xs font-medium text-gray-900">
          {format(date, 'MMM d')}
        </p>
        <p className="text-xs text-gray-500">
          {payment.cutoff}
        </p>
      </div>

      {/* Scheduled amount */}
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">
          {formatPeso(payment.scheduledAmount)}
        </p>
        {payment.actualAmount &&
         payment.actualAmount !== payment.scheduledAmount && (
          <p className="text-xs text-amber-600">
            Actual: {formatPeso(payment.actualAmount)}
          </p>
        )}
      </div>

      {/* Running balance */}
      <div className="text-right w-24 shrink-0">
        <p className="text-xs text-gray-500">Balance</p>
        <p className={`text-sm font-semibold ${
          payment.runningBalance <= 0
            ? 'text-green-600'
            : 'text-gray-900'
        }`}>
          {payment.runningBalance <= 0
            ? '✓ Done'
            : formatPeso(payment.runningBalance)
          }
        </p>
      </div>

      {/* Status selector */}
      <select
        value={payment.status}
        onChange={handleStatusChange}
        className={`
          text-xs font-medium px-2 py-1 rounded-lg border
          cursor-pointer shrink-0
          ${config.bg} ${config.text} ${config.border}
        `}
      >
        {Object.values(PAYMENT_STATUS).map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  )
}

export default PaymentRow