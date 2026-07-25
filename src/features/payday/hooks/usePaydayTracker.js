import { useState, useMemo, useEffect } from 'react'
import { format } from 'date-fns'
import usePaydayStore from '../store/paydayStore'
import useBillsStore from '../../bills/store/billsStore'
import { getDefaultCutoff } from '../../../utils/dates'
import { CUTOFFS } from '../../../constants'

export function usePaydayTracker() {
  const { bills } = useBillsStore()
  const {
    initSession,
    toggleEntry,
    updateAccountBalance,
    updateEntryAmount,
    getActiveSession,
  } = usePaydayStore()

  const [cutoff, setCutoff] = useState(getDefaultCutoff)
  const [cutoffDate] = useState(() => {
    const today = new Date()
    const day = today.getDate() >= 15 ? 15 : 30
    return format(new Date(today.getFullYear(), today.getMonth(), day), 'yyyy-MM-dd')
  })

  // Initialize or resume session when cutoff changes
  useEffect(() => {
    initSession(cutoff, cutoffDate, bills)
  }, [cutoff, cutoffDate])
  //  ↑ intentionally omitting bills and initSession from deps
  //    We only want to re-init when the cutoff itself changes
  //    not every time a bill is edited elsewhere

  const session = getActiveSession()

  // ── Derived computations ──────────────────────────────
  // All computed from session data — never stored

  const totalFunds = useMemo(() => {
    if (!session) return 0
    return session.accounts.reduce((sum, acc) => sum + acc.balance, 0)
  }, [session?.accounts])

  const totalBills = useMemo(() => {
    if (!session) return 0
    return session.entries.reduce((sum, e) => sum + e.actualAmount, 0)
  }, [session?.entries])

  const totalPaid = useMemo(() => {
    if (!session) return 0
    return session.entries
      .filter((e) => e.isPaid)
      .reduce((sum, e) => sum + e.actualAmount, 0)
  }, [session?.entries])

  const remainingBills = totalBills - totalPaid
  const expectedRemaining = totalFunds - totalBills
  const actualRemaining = totalFunds - totalPaid

  const mayaTotal = useMemo(() => {
    if (!session) return 0
    return session.entries
      .filter((e) => e.paymentMethod === 'Maya')
      .reduce((sum, e) => sum + e.actualAmount, 0)
  }, [session?.entries])

  const nonMayaTotal = totalBills - mayaTotal

  const allPaid = session?.entries.length > 0 &&
    session.entries.every((e) => e.isPaid)

  const handleCutoffChange = (newCutoff) => {
    setCutoff(newCutoff)
  }

  return {
    // Session data
    session,
    cutoff,
    cutoffDate,

    // Derived totals
    totalFunds,
    totalBills,
    totalPaid,
    remainingBills,
    expectedRemaining,
    actualRemaining,
    mayaTotal,
    nonMayaTotal,
    allPaid,

    // Actions
    handleCutoffChange,
    toggleEntry,
    updateAccountBalance,
    updateEntryAmount,
  }
}