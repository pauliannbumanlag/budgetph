import { nanoid } from 'nanoid'
import { format, addMonths } from 'date-fns'
import { PAYMENT_STATUS } from '../../../constants'
import { monthlyPayment, cutoffPayment } from '../../../utils/calculations'

/**
 * Generates the full payment schedule for a loan
 * Two payments per month: 15th and 30th
 *
 * @param {object} loan
 * @returns {Array<LoanPayment>}
 */
export function generatePaymentSchedule(loan) {
  const { principal, interestRate, termMonths, startDate } = loan
  const perCutoff = cutoffPayment(principal, interestRate, termMonths)
  const start = new Date(startDate)
  const payments = []

  for (let month = 0; month < termMonths; month++) {
    const base = addMonths(start, month)
    const year = base.getFullYear()
    const monthIndex = base.getMonth()

    // Two payments per month
    const cutoffs = [
      { day: 15, cutoff: '15th' },
      { day: 30, cutoff: '30th' },
    ]

    for (const { day, cutoff } of cutoffs) {
      payments.push({
        id: nanoid(),
        loanId: loan.id,
        paymentDate: format(new Date(year, monthIndex, day), 'yyyy-MM-dd'),
        cutoff,
        scheduledAmount: Math.round(perCutoff * 100) / 100,
        actualAmount: null,          // null until paid
        status: PAYMENT_STATUS.PENDING,
        notes: '',
        createdAt: new Date().toISOString(),
      })
    }
  }

  return payments
}

/**
 * Computes the running balance after each payment
 * Returns payments array with runningBalance field added
 *
 * @param {object} loan
 * @param {Array} payments - sorted by paymentDate ascending
 * @returns {Array} payments with runningBalance
 */
export function computeRunningBalance(loan, payments) {
  let balance = loan.principal +
    (loan.principal * (loan.interestRate / 100) * loan.termMonths)

  return payments.map((payment) => {
    if (payment.status === PAYMENT_STATUS.PAID) {
      const paid = payment.actualAmount ?? payment.scheduledAmount
      balance = Math.max(0, balance - paid)
    }

    return { ...payment, runningBalance: Math.round(balance * 100) / 100 }
  })
}

/**
 * Finds the estimated completion date
 * First payment where running balance hits 0
 *
 * @param {Array} paymentsWithBalance - output of computeRunningBalance
 * @returns {string|null} ISO date string or null if not yet complete
 */
export function getEstimatedCompletionDate(paymentsWithBalance) {
  const completed = paymentsWithBalance.find((p) => p.runningBalance <= 0)
  return completed?.paymentDate ?? null
}