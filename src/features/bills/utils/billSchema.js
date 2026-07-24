import { nanoid } from 'nanoid'
import { BILL_TYPES } from '../../../constants'

/**
 * Creates a new bill object with defaults
 * @param {Partial<Bill>} overrides
 * @returns {Bill}
 */
export function createBill(overrides = {}) {
  const now = new Date().toISOString()

  return {
    id: nanoid(),
    name: '',
    category: 'Others',
    amount: 0,
    deadlineDay: 1,
    paymentMethod: 'Cash',
    isActive: true,
    type: BILL_TYPES.PAY,
    savePercent: null,
    isVariable: false,
    notes: '',
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}

/**
 * Validates a bill form object
 * @param {object} formData
 * @returns {object} errors — empty object means valid
 */
export function validateBill(formData) {
  const errors = {}

  if (!formData.name?.trim()) {
    errors.name = 'Bill name is required'
  }

  if (!formData.amount || Number(formData.amount) <= 0) {
    errors.amount = 'Amount must be greater than zero'
  }

  if (!formData.deadlineDay ||
      Number(formData.deadlineDay) < 1 ||
      Number(formData.deadlineDay) > 31) {
    errors.deadlineDay = 'Deadline must be between 1 and 31'
  }

  if (formData.type === 'Split') {
    const pct = Number(formData.savePercent)
    if (!pct || pct <= 0 || pct >= 100) {
      errors.savePercent = 'Save % must be between 1 and 99'
    }
  }

  return errors
}