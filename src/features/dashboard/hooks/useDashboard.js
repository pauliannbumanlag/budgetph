import { useMemo } from 'react'
import { isWithinInterval, addDays, startOfDay } from 'date-fns'
import useBillsStore from '../../bills/store/billsStore'
import useLoansStore from '../../loans/store/loansStore'
import usePaydayStore from '../../payday/store/paydayStore'
import { getDefaultCutoff } from '../../../utils/dates'
import {
  getBillsForCutoff,
  computeCutoffAmount,
} from '../../../utils/calculations'
import { PAYMENT_STATUS } from '../../../constants'

export function useDashboard() {
  const { bills } = useBillsStore()
  const { loans, getLoanSummary } = useLoansStore()
  const { getActiveSession } = usePaydayStore()

  const cutoff = getDefaultCutoff()
  const session = getActiveSession()

  // ── Total available funds from active session ─────────
  const totalFunds = useMemo(() => {
    if (!session) return 0
    return session.accounts.reduce((sum, acc) => sum + acc.balance, 0)
  }, [session])

  // ── Bills summary for current cutoff ──────────────────
  const cutoffBills = useMemo(() => {
    return getBillsForCutoff(bills, cutoff)
  }, [bills, cutoff])

  const totalBills = useMemo(() => {
    return cutoffBills.reduce(
      (sum, bill) => sum + computeCutoffAmount(bill, cutoff), 0
    )
  }, [cutoffBills, cutoff])

  const totalPaid = useMemo(() => {
    if (!session) return 0
    return session.entries
      .filter((e) => e.isPaid)
      .reduce((sum, e) => sum + e.actualAmount, 0)
  }, [session])

  const expectedRemaining = totalFunds - totalBills
  const actualRemaining   = totalFunds - totalPaid

  // ── Upcoming bills — due within next 7 days ───────────
  const upcomingBills = useMemo(() => {
    const today = startOfDay(new Date())
    const in7Days = addDays(today, 7)
    const currentDay = today.getDate()

    return bills
      .filter((bill) => {
        if (!bill.isActive) return false

        // Normalize deadline to a date this month
        const thisMonth = new Date(
          today.getFullYear(),
          today.getMonth(),
          bill.deadlineDay
        )

        return isWithinInterval(thisMonth, { start: today, end: in7Days })
      })
      .sort((a, b) => a.deadlineDay - b.deadlineDay)
      .slice(0, 5) // show max 5
  }, [bills])

  // ── Loans overview ────────────────────────────────────
  const loansSummary = useMemo(() => {
    return loans.map((loan) => getLoanSummary(loan.id)).filter(Boolean)
  }, [loans, getLoanSummary])

  const totalLoanBalance = useMemo(() => {
    return loansSummary.reduce((sum, s) => sum + s.remainingBalance, 0)
  }, [loansSummary])

  // ── Monthly bills total (all active bills) ────────────
  const monthlyBillsTotal = useMemo(() => {
    return bills
      .filter((b) => b.isActive)
      .reduce((sum, b) => sum + b.amount, 0)
  }, [bills])

  return {
    // Summary
    cutoff,
    totalFunds,
    totalBills,
    totalPaid,
    expectedRemaining,
    actualRemaining,

    // Upcoming
    upcomingBills,

    // Loans
    loansSummary,
    totalLoanBalance,

    // Bills meta
    monthlyBillsTotal,
    activeBillsCount: bills.filter((b) => b.isActive).length,
  }
}