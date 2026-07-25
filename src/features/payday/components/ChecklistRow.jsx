import { useState } from 'react'
import { formatPeso } from '../../../utils/currency'

const typeBadgeStyles = {
  Pay:  'bg-red-100 text-red-700',
  Save: 'bg-blue-100 text-blue-700',
}

function ChecklistRow({ entry, onToggle, onUpdateAmount }) {
  const [isEditingAmount, setIsEditingAmount] = useState(false)
  const [tempAmount, setTempAmount] = useState('')

  function handleAmountClick() {
    if (!entry.isVariable) return
    setTempAmount(String(entry.actualAmount))
    setIsEditingAmount(true)
  }

  function handleAmountBlur() {
    const parsed = parseFloat(tempAmount)
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateAmount(entry.billId, parsed)
    }
    setIsEditingAmount(false)
  }

  return (
    <div className={`
      flex items-center gap-3 p-3 border-b last:border-b-0
      transition-colors
      ${entry.isPaid ? 'bg-gray-50' : 'bg-white'}
    `}>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(entry.billId)}
        className={`
          w-6 h-6 rounded-full border-2 flex items-center
          justify-center shrink-0 transition-all
          ${entry.isPaid
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-primary-400'
          }
        `}
      >
        {entry.isPaid && (
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
            <path d="M2 6l3 3 5-5" stroke="white"
                  strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
      </button>

      {/* Bill info */}
      <div className="flex-1 min-w-0">
        <p className={`
          text-sm font-medium truncate transition-colors
          ${entry.isPaid ? 'line-through text-gray-400' : 'text-gray-900'}
        `}>
          {entry.billName}
          {entry.isVariable && (
            <span className="text-amber-500 ml-1 text-xs">~</span>
          )}
        </p>
        <p className="text-xs text-gray-500">
          {entry.paymentMethod}
        </p>
      </div>

      {/* Type badge */}
      <span className={`
        text-xs px-2 py-0.5 rounded-full font-medium shrink-0
        ${typeBadgeStyles[entry.type] ?? typeBadgeStyles.Pay}
      `}>
        {entry.type}
      </span>

      {/* Amount — tappable if variable */}
      <div className="text-right shrink-0">
        {isEditingAmount ? (
          <input
            type="number"
            className="w-24 text-right border rounded px-2 py-1 text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={tempAmount}
            autoFocus
            onChange={(e) => setTempAmount(e.target.value)}
            onBlur={handleAmountBlur}
          />
        ) : (
          <button
            onClick={handleAmountClick}
            className={`
              text-sm font-semibold
              ${entry.isPaid ? 'text-gray-400' : 'text-gray-900'}
              ${entry.isVariable
                ? 'underline decoration-dashed decoration-amber-400 cursor-pointer'
                : 'cursor-default'
              }
            `}
          >
            {formatPeso(entry.actualAmount)}
          </button>
        )}
      </div>
    </div>
  )
}

export default ChecklistRow