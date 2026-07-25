import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { formatPeso } from '../../../utils/currency'

function FundsPanel({ accounts, totalFunds, onUpdateBalance }) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="card">
      {/* Header — always visible */}
      <button
        className="w-full flex items-center justify-between"
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        <div className="text-left">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Total Available Funds
          </p>
          <p className="text-2xl font-bold text-gray-900">
            {formatPeso(totalFunds)}
          </p>
        </div>
        {isExpanded
          ? <ChevronUp size={18} className="text-gray-400" />
          : <ChevronDown size={18} className="text-gray-400" />
        }
      </button>

      {/* Account inputs — collapsible */}
      {isExpanded && (
        <div className="mt-3 pt-3 border-t flex flex-col gap-2">
          {accounts.map((acc) => (
            <div key={acc.id} className="flex items-center gap-3">
              <label className="text-sm text-gray-600 w-24 shrink-0">
                {acc.name}
              </label>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2
                                 text-gray-400 text-sm">₱</span>
                <input
                  type="number"
                  className="input pl-7 text-right"
                  value={acc.balance || ''}
                  placeholder="0.00"
                  onChange={(e) =>
                    onUpdateBalance(acc.id, e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FundsPanel