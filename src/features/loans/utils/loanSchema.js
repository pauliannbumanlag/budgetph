import { nanoid } from 'nanoid'

/**
 * Creates a new loan object with defaults
 */
export function createLoan(overrides = {}) {
  const now = new Date().toISOString()
  return {
    id: nanoid(),
    name: '',
    principal: 0,
    interestRate: 0,
    termMonths: 12,
    startDate: '',
    notes: '',
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}

/**
 * Validates loan form input
 * @returns {object} errors — empty means valid
 */
export function validateLoan(formData) {
  const errors = {}

  if (!formData.name?.trim()) {
    errors.name = 'Loan name is required'
  }

  if (!formData.principal || Number(formData.principal) <= 0) {
    errors.principal = 'Principal must be greater than zero'
  }

  if (Number(formData.interestRate) < 0) {
    errors.interestRate = 'Interest rate cannot be negative'
  }

  if (!formData.termMonths || Number(formData.termMonths) < 1) {
    errors.termMonths = 'Term must be at least 1 month'
  }

  if (!formData.startDate) {
    errors.startDate = 'Start date is required'
  }

  return errors
}