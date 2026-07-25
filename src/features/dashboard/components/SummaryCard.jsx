import { formatPeso } from '../../../utils/currency'

function SummaryCard({ label, value, isCurrency = true, highlight }) {
  const valueColor =
    highlight === 'positive' ? 'text-green-600' :
    highlight === 'negative' ? 'text-red-600' :
    'text-gray-900'

  return (
    <div className="card flex flex-col gap-1">
      <p className="text-xs font-medium text-gray-500 uppercase
                    tracking-wide leading-none">
        {label}
      </p>
      <p className={`text-xl font-bold leading-tight ${valueColor}`}>
        {isCurrency ? formatPeso(value) : value}
      </p>
    </div>
  )
}

export default SummaryCard