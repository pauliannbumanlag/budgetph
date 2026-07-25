import { formatPeso } from '../../../utils/currency'

function SummaryRow({ label, value, highlight }) {
  const valueColor = highlight === 'positive'
    ? 'text-green-600'
    : highlight === 'negative'
    ? 'text-red-600'
    : 'text-gray-900'

  return (
    <div className="flex items-center justify-between py-2 border-b
                    last:border-b-0">
      <span className="text-sm text-gray-600">{label}</span>
      <span className={`text-sm font-semibold ${valueColor}`}>
        {formatPeso(value)}
      </span>
    </div>
  )
}

function PaydaySummary({
  totalBills,
  totalPaid,
  remainingBills,
  mayaTotal,
  nonMayaTotal,
  expectedRemaining,
  actualRemaining,
}) {
  const getHighlight = (value) =>
    value > 0 ? 'positive' : value < 0 ? 'negative' : null

  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">
        Summary
      </h3>

      <SummaryRow label="Total Bills This Cutoff" value={totalBills} />
      <SummaryRow label="Total Bills Paid"        value={totalPaid} />
      <SummaryRow label="Remaining Bills"         value={remainingBills} />

      <div className="my-2 border-t" />

      <SummaryRow label="Maya Payments"     value={mayaTotal} />
      <SummaryRow label="Non-Maya Payments" value={nonMayaTotal} />

      <div className="my-2 border-t" />

      <SummaryRow
        label="Expected Remaining"
        value={expectedRemaining}
        highlight={getHighlight(expectedRemaining)}
      />
      <SummaryRow
        label="Actual Remaining"
        value={actualRemaining}
        highlight={getHighlight(actualRemaining)}
      />
    </div>
  )
}

export default PaydaySummary