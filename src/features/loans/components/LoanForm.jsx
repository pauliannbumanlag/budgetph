import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { validateLoan } from '../utils/loanSchema'
import { monthlyPayment, cutoffPayment } from '../../../utils/calculations'
import { formatPeso } from '../../../utils/currency'

const EMPTY_FORM = {
  name: '',
  principal: '',
  interestRate: '',
  termMonths: '',
  startDate: '',
  notes: '',
}

function LoanForm({ loan, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (loan) {
      setForm({
        ...EMPTY_FORM,
        ...loan,
        principal:    String(loan.principal),
        interestRate: String(loan.interestRate),
        termMonths:   String(loan.termMonths),
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [loan])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleSubmit() {
    const errs = validateLoan(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onSave(form)
  }

  // Live payment preview
  const principal    = Number(form.principal) || 0
  const interestRate = Number(form.interestRate) || 0
  const termMonths   = Number(form.termMonths) || 0
  const showPreview  = principal > 0 && termMonths > 0

  const previewMonthly = showPreview
    ? monthlyPayment(principal, interestRate, termMonths)
    : 0
  const previewCutoff = showPreview
    ? cutoffPayment(principal, interestRate, termMonths)
    : 0
  const previewTotal = showPreview
    ? principal + (principal * (interestRate / 100) * termMonths)
    : 0

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end
                    sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-md rounded-t-2xl
                      sm:rounded-2xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b
                        sticky top-0 bg-white">
          <h2 className="text-lg font-semibold">
            {loan ? 'Edit Loan' : 'Add Loan'}
          </h2>
          <button onClick={onClose}
                  className="p-1 rounded-lg hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">

          {/* Loan Name */}
          <div>
            <label className="label">Loan Name</label>
            <input
              className={`input ${errors.name ? 'border-red-400' : ''}`}
              placeholder="e.g. Cash Loan (Sir JR)"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Principal + Interest */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Principal (₱)</label>
              <input
                className={`input ${errors.principal ? 'border-red-400' : ''}`}
                type="number"
                placeholder="100000"
                value={form.principal}
                onChange={(e) => handleChange('principal', e.target.value)}
              />
              {errors.principal && (
                <p className="text-red-500 text-xs mt-1">{errors.principal}</p>
              )}
            </div>
            <div>
              <label className="label">Interest Rate (%)</label>
              <input
                className={`input ${errors.interestRate ? 'border-red-400' : ''}`}
                type="number"
                step="0.1"
                placeholder="1.5"
                value={form.interestRate}
                onChange={(e) => handleChange('interestRate', e.target.value)}
              />
              {errors.interestRate && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.interestRate}
                </p>
              )}
            </div>
          </div>

          {/* Term + Start Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Term (months)</label>
              <input
                className={`input ${errors.termMonths ? 'border-red-400' : ''}`}
                type="number"
                placeholder="36"
                value={form.termMonths}
                onChange={(e) => handleChange('termMonths', e.target.value)}
              />
              {errors.termMonths && (
                <p className="text-red-500 text-xs mt-1">{errors.termMonths}</p>
              )}
            </div>
            <div>
              <label className="label">Start Date</label>
              <input
                className={`input ${errors.startDate ? 'border-red-400' : ''}`}
                type="date"
                value={form.startDate}
                onChange={(e) => handleChange('startDate', e.target.value)}
              />
              {errors.startDate && (
                <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
              )}
            </div>
          </div>

          {/* Live preview */}
          {showPreview && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-blue-700 mb-2 uppercase
                            tracking-wide">
                Payment Preview
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xs text-blue-600">Monthly</p>
                  <p className="font-bold text-blue-900 text-sm">
                    {formatPeso(previewMonthly)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-blue-600">Per Cutoff</p>
                  <p className="font-bold text-blue-900 text-sm">
                    {formatPeso(previewCutoff)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-blue-600">Total</p>
                  <p className="font-bold text-blue-900 text-sm">
                    {formatPeso(previewTotal)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="label">Notes (optional)</label>
            <textarea
              className="input resize-none"
              rows={2}
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 p-4 border-t sticky bottom-0 bg-white">
          <button className="btn-secondary flex-1" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary flex-1" onClick={handleSubmit}>
            {loan ? 'Save Changes' : 'Add Loan'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoanForm