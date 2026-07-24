import { Edit2, Power, Trash2 } from 'lucide-react'
import TypeBadge from '../../../components/shared/TypeBadge'
import { formatPeso } from '../../../utils/currency'

function BillCard({ bill, onEdit, onToggleActive, onDelete }) {
  return (
    <div className={`
      card flex flex-col gap-2
      ${!bill.isActive ? 'opacity-50' : ''}
    `}>

      {/* Top row: name + amount */}
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 truncate">
            {bill.name}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {bill.paymentMethod} · Day {bill.deadlineDay} · {bill.category}
          </p>
        </div>
        <p className="font-bold text-gray-900 ml-3">
          {formatPeso(bill.amount)}
          {bill.isVariable && (
            <span className="text-amber-500 text-xs ml-1">~</span>
          )}
        </p>
      </div>

      {/* Middle row: badges */}
      <div className="flex items-center gap-2">
        <TypeBadge type={bill.type} />
        {bill.type === 'Split' && (
          <span className="text-xs text-gray-500">
            Save {bill.savePercent}%
          </span>
        )}
        {bill.isVariable && (
          <span className="text-xs bg-amber-50 text-amber-700
                           border border-amber-200 rounded-full
                           px-2 py-0.5">
            Variable
          </span>
        )}
        <span className={`
          text-xs rounded-full px-2 py-0.5 ml-auto
          ${bill.isActive
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-gray-100 text-gray-500 border border-gray-200'
          }
        `}>
          {bill.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      {/* Bottom row: actions */}
      <div className="flex items-center gap-2 pt-1 border-t">
        <button
          onClick={() => onEdit(bill)}
          className="flex items-center gap-1 text-xs text-gray-600
                     hover:text-primary-600 transition-colors px-2 py-1
                     rounded hover:bg-gray-50"
        >
          <Edit2 size={13} />
          Edit
        </button>

        <button
          onClick={() => onToggleActive(bill.id)}
          className="flex items-center gap-1 text-xs text-gray-600
                     hover:text-amber-600 transition-colors px-2 py-1
                     rounded hover:bg-amber-50"
        >
          <Power size={13} />
          {bill.isActive ? 'Deactivate' : 'Activate'}
        </button>

        <button
          onClick={() => onDelete(bill)}
          className="flex items-center gap-1 text-xs text-gray-600
                     hover:text-red-600 transition-colors px-2 py-1
                     rounded hover:bg-red-50 ml-auto"
        >
          <Trash2 size={13} />
          Delete
        </button>
      </div>
    </div>
  )
}

export default BillCard