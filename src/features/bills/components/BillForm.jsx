import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { validateBill } from '../utils/billSchema'
import { BILL_CATEGORIES, BILL_TYPES, PAYMENT_METHODS } from '../../../constants'

const EMPTY_FORM = {
  name: '',
  category: 'Others',
  amount: '',
  deadlineDay: '',
  paymentMethod: 'Maya',
  type: 'Pay',
  savePercent: '50',
  isVariable: false,
  isActive: true,
  notes: '',
}

function BillForm({ bill, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  // Pre-fill form when editing
  useEffect(() => {
    if (bill) {
      setForm({
        ...EMPTY_FORM,
        ...bill,
        amount: String(bill.amount),
        deadlineDay: String(bill.deadlineDay),
        savePercent: String(bill.savePercent ?? 50),
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [bill])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleSubmit() {
    const validationErrors = validateBill(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSave(form)
  }

  const isEditing = Boolean(bill)
  const showSavePercent = form.type === BILL_TYPES.SPLIT

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end
                    sm:items-center justify-center p-0 sm:p-4">

      {/* Modal panel */}
      <div className="bg-white w-full sm:max-w-md rounded-t-2xl
                      sm:rounded-2xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b
                        sticky top-0 bg-white">
          <h2 className="text-lg font-semibold">
            {isEditing ? 'Edit Bill' : 'Add Bill'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form body */}
        <div className="p-4 flex flex-col gap-4">

          {/* Bill Name */}
          <div>
            <label className="label">Bill Name</label>
            <input
              className={`input ${errors.name ? 'border-red-400' : ''}`}
              placeholder="e.g. Netflix, Electricity"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Category + Amount */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Category</label>
              <select
                className="input"
                value={form.category}
                onChange={(e) => handleChange('category', e.target.value)}
              >
                {BILL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Amount (₱)</label>
              <input
                className={`input ${errors.amount ? 'border-red-400' : ''}`}
                type="number"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
              />
              {errors.amount && (
                <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
              )}
            </div>
          </div>

          {/* Deadline + Payment Method */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Deadline Day</label>
              <input
                className={`input ${errors.deadlineDay ? 'border-red-400' : ''}`}
                type="number"
                min="1"
                max="31"
                placeholder="1-31"
                value={form.deadlineDay}
                onChange={(e) => handleChange('deadlineDay', e.target.value)}
              />
              {errors.deadlineDay && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.deadlineDay}
                </p>
              )}
            </div>
            <div>
              <label className="label">Payment Method</label>
              <select
                className="input"
                value={form.paymentMethod}
                onChange={(e) => handleChange('paymentMethod', e.target.value)}
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Type toggle */}
          <div>
            <label className="label">Bill Type</label>
            <div className="flex gap-2">
              {Object.values(BILL_TYPES).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleChange('type', t)}
                  className={`
                    flex-1 py-2 rounded-lg text-sm font-medium
                    border transition-colors
                    ${form.type === t
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-gray-600 border-gray-300'
                    }
                  `}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Save % — progressive disclosure */}
          {showSavePercent && (
            <div>
              <label className="label">
                Save % (pre-save this much each cutoff)
              </label>
              <input
                className={`input ${errors.savePercent ? 'border-red-400' : ''}`}
                type="number"
                min="1"
                max="99"
                placeholder="50"
                value={form.savePercent}
                onChange={(e) => handleChange('savePercent', e.target.value)}
              />
              {errors.savePercent && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.savePercent}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                You'll set aside {form.savePercent}% (
                {form.amount
                  ? `₱${(Number(form.amount) * Number(form.savePercent) / 100).toLocaleString()}`
                  : '₱0'
                }) each pre-save cutoff
              </p>
            </div>
          )}

          {/* Variable toggle */}
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only"
                checked={form.isVariable}
                onChange={(e) => handleChange('isVariable', e.target.checked)}
              />
              <div className={`
                w-10 h-6 rounded-full transition-colors
                ${form.isVariable ? 'bg-amber-500' : 'bg-gray-300'}
              `} />
              <div className={`
                absolute top-1 w-4 h-4 bg-white rounded-full
                shadow transition-transform
                ${form.isVariable ? 'translate-x-5' : 'translate-x-1'}
              `} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">
                Variable amount
              </p>
              <p className="text-xs text-gray-500">
                Amount changes each cutoff (electricity, water, etc.)
              </p>
            </div>
          </label>

          {/* Notes */}
          <div>
            <label className="label">Notes (optional)</label>
            <textarea
              className="input resize-none"
              rows={2}
              placeholder="Any remarks..."
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-4 border-t sticky bottom-0 bg-white">
          <button className="btn-secondary flex-1" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary flex-1" onClick={handleSubmit}>
            {isEditing ? 'Save Changes' : 'Add Bill'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BillForm