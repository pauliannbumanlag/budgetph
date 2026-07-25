import { useMemo } from 'react'
import useLoansStore from '../store/loansStore'
import {
  computeRunningBalance,
  getEstimatedCompletionDate,
} from '../utils/loanCalculations'
import { formatDate } from '../../../utils/dates'

export function useLoanDetail(loanId) {
  const { loans, updatePaymentStatus, getPaymentsForLoan, getLoanSummary } =
    useLoansStore()

  const loan = loans.find((l) => l.id === loanId)
  const rawPayments = getPaymentsForLoan(loanId)
  const summary = getLoanSummary(loanId)

  const paymentsWithBalance = useMemo(() => {
    if (!loan || !rawPayments.length) return []
    return computeRunningBalance(loan, rawPayments)
  }, [loan, rawPayments])

  const estimatedCompletionDate = useMemo(() => {
    const date = getEstimatedCompletionDate(paymentsWithBalance)
    return date ? formatDate(date) : 'In progress'
  }, [paymentsWithBalance])

  return {
    loan,
    summary,
    paymentsWithBalance,
    estimatedCompletionDate,
    updatePaymentStatus,
  }
}