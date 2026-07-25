import { formatPeso } from '../../../utils/currency'

const methodColors = {
  Maya:        'bg-purple-100 text-purple-700',
  Cash:        'bg-green-100 text-green-700',
  PNB:         'bg-blue-100 text-blue-700',
  Maribank:    'bg-orange-100 text-orange-700',
  GCash:       'bg-blue-100 text-blue-800',
  'Credit Card': 'bg-red-100 text-red-700',
}

function UpcomingBillsList({ bills }) {
  if (bills.length === 0) {
    return (
      <div className="card text-center py-6">
        <p className="text-2xl mb-1">🎉</p>
        <p className="text-sm text-gray-500">
          No bills due in the next 7 days
        </p>
      </div>
    )
  }

  return (
    <div className="card p-0 overflow-hidden">
      <div className="px-4 py-3 border-b bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-700">
          Due in Next 7 Days
        </h2>
      </div>
      {bills.map((bill) => (
        <div key={bill.id}
             className="flex items-center gap-3 px-4 py-3
                        border-b last:border-b-0">

          {/* Day bubble */}
          <div className="w-10 h-10 rounded-full bg-primary-50
                          flex flex-col items-center justify-center
                          shrink-0">
            <span className="text-xs font-bold text-primary-600 leading-none">
              {bill.deadlineDay}
            </span>
            <span className="text-xs text-primary-400 leading-none">
              day
            </span>
          </div>

          {/* Bill info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {bill.name}
            </p>
            <span className={`
              text-xs px-2 py-0.5 rounded-full font-medium
              ${methodColors[bill.paymentMethod] ?? 'bg-gray-100 text-gray-600'}
            `}>
              {bill.paymentMethod}
            </span>
          </div>

          {/* Amount */}
          <p className="text-sm font-semibold text-gray-900 shrink-0">
            {bill.isVariable
              ? <span className="text-amber-600">~{formatPeso(bill.amount)}</span>
              : formatPeso(bill.amount)
            }
          </p>
        </div>
      ))}
    </div>
  )
}

export default UpcomingBillsList