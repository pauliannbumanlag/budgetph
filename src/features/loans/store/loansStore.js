import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import { STORAGE_KEYS, PAYMENT_STATUS } from '../../../constants'
import { createLoan } from '../utils/loanSchema'
import { generatePaymentSchedule } from '../utils/loanCalculations'
import { monthlyPayment, cutoffPayment } from '../../../utils/calculations'

const useLoansStore = create(
  persist(
    (set, get) => ({

      // ── State ──────────────────────────────────────────
      loans: [],
      payments: [],      // all loan payments, flat array

      // ── Loan Actions ───────────────────────────────────

      addLoan: (formData) => {
        const loan = createLoan({
          ...formData,
          principal:    Number(formData.principal),
          interestRate: Number(formData.interestRate),
          termMonths:   Number(formData.termMonths),
        })

        // Compute derived fields to store on the loan for easy display
        loan.monthlyPayment = monthlyPayment(
          loan.principal, loan.interestRate, loan.termMonths
        )
        loan.cutoffPayment = cutoffPayment(
          loan.principal, loan.interestRate, loan.termMonths
        )

        // Auto-generate the full payment schedule
        const schedule = generatePaymentSchedule(loan)

        set((state) => ({
          loans: [...state.loans, loan],
          payments: [...state.payments, ...schedule],
        }))
      },

      updateLoan: (id, formData) => {
        // Updating a loan regenerates its schedule
        // Existing payments for this loan are removed and rebuilt
        const updatedLoan = {
          ...get().loans.find((l) => l.id === id),
          ...formData,
          principal:    Number(formData.principal),
          interestRate: Number(formData.interestRate),
          termMonths:   Number(formData.termMonths),
          updatedAt: new Date().toISOString(),
        }

        updatedLoan.monthlyPayment = monthlyPayment(
          updatedLoan.principal,
          updatedLoan.interestRate,
          updatedLoan.termMonths
        )
        updatedLoan.cutoffPayment = cutoffPayment(
          updatedLoan.principal,
          updatedLoan.interestRate,
          updatedLoan.termMonths
        )

        const newSchedule = generatePaymentSchedule(updatedLoan)

        set((state) => ({
          loans: state.loans.map((l) => l.id === id ? updatedLoan : l),
          // Remove old payments for this loan, add regenerated ones
          payments: [
            ...state.payments.filter((p) => p.loanId !== id),
            ...newSchedule,
          ],
        }))
      },

      deleteLoan: (id) => {
        set((state) => ({
          loans: state.loans.filter((l) => l.id !== id),
          payments: state.payments.filter((p) => p.loanId !== id),
        }))
      },

      // ── Payment Actions ────────────────────────────────

      updatePaymentStatus: (paymentId, status, actualAmount = null) => {
        set((state) => ({
          payments: state.payments.map((p) =>
            p.id === paymentId
              ? {
                  ...p,
                  status,
                  actualAmount: status === PAYMENT_STATUS.PAID
                    ? (actualAmount ?? p.scheduledAmount)
                    : null,
                  paidAt: status === PAYMENT_STATUS.PAID
                    ? new Date().toISOString()
                    : null,
                }
              : p
          ),
        }))
      },

      // ── Selectors ──────────────────────────────────────

      getPaymentsForLoan: (loanId) => {
        return get().payments
          .filter((p) => p.loanId === loanId)
          .sort((a, b) => a.paymentDate.localeCompare(b.paymentDate))
      },

      getLoanSummary: (loanId) => {
        const loan = get().loans.find((l) => l.id === loanId)
        if (!loan) return null

        const payments = get().getPaymentsForLoan(loanId)
        const totalRepayable = loan.principal +
          (loan.principal * (loan.interestRate / 100) * loan.termMonths)
        const totalPaid = payments
          .filter((p) => p.status === PAYMENT_STATUS.PAID)
          .reduce((sum, p) => sum + (p.actualAmount ?? p.scheduledAmount), 0)

        return {
          loan,
          totalRepayable,
          totalPaid,
          remainingBalance: Math.max(0, totalRepayable - totalPaid),
          paymentsMade: payments.filter(
            (p) => p.status === PAYMENT_STATUS.PAID
          ).length,
          paymentsRemaining: payments.filter(
            (p) => p.status === PAYMENT_STATUS.PENDING
          ).length,
          percentPaid: totalRepayable > 0
            ? Math.min(100, (totalPaid / totalRepayable) * 100)
            : 0,
        }
      },

    }),
    { name: STORAGE_KEYS.LOANS }
  )
)

export default useLoansStore