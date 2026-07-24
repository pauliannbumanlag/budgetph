import { BILL_TYPES, CUTOFFS } from '../constants'

/**
 * Calculates total repayable amount using flat interest
 * Standard Philippine lending computation
 */
export function flatInterestTotal(principal, ratePercent, termMonths) {
  return principal + (principal * (ratePercent / 100) * termMonths)
}

/**
 * Monthly payment using flat interest
 */
export function monthlyPayment(principal, ratePercent, termMonths) {
  if (ratePercent === 0) return principal / termMonths
  return flatInterestTotal(principal, ratePercent, termMonths) / termMonths
}

/**
 * Per-cutoff payment (twice a month)
 */
export function cutoffPayment(principal, ratePercent, termMonths) {
  return monthlyPayment(principal, ratePercent, termMonths) / 2
}

/**
 * Determines if a deadline day falls in the 15th cutoff range (15-29)
 */
export function isIn15thRange(deadlineDay) {
  return deadlineDay >= 15 && deadlineDay <= 29
}

/**
 * Determines if a deadline day falls in the 30th cutoff range (30,31,1-14)
 */
export function isIn30thRange(deadlineDay) {
  return deadlineDay >= 30 || deadlineDay <= 14
}

/**
 * Resolves the display type for a bill in a given cutoff
 * Pay bills always show Pay
 * Split bills show Save in the opposite cutoff, Pay in their own cutoff
 */
export function resolveBillType(bill, cutoff) {
  if (bill.type === BILL_TYPES.PAY) return 'Pay'

  const inCurrentRange = cutoff === CUTOFFS.FIFTEENTH
    ? isIn15thRange(bill.deadlineDay)
    : isIn30thRange(bill.deadlineDay)

  return inCurrentRange ? 'Pay' : 'Save'
}

/**
 * Computes the amount to show for a bill in a given cutoff
 * Split bills show savePercent in Save cutoff, remainder in Pay cutoff
 */
export function computeCutoffAmount(bill, cutoff) {
  if (bill.type === BILL_TYPES.PAY) return bill.amount

  const displayType = resolveBillType(bill, cutoff)

  if (displayType === 'Save') {
    return bill.amount * (bill.savePercent / 100)
  } else {
    return bill.amount * (1 - bill.savePercent / 100)
  }
}

/**
 * Filters and sorts bills for a given cutoff
 * Split bills appear in both cutoffs
 */
export function getBillsForCutoff(bills, cutoff) {
  return bills
    .filter(bill => {
      if (!bill.isActive) return false
      if (bill.type === BILL_TYPES.SPLIT) return true

      return cutoff === CUTOFFS.FIFTEENTH
        ? isIn15thRange(bill.deadlineDay)
        : isIn30thRange(bill.deadlineDay)
    })
    .sort((a, b) => {
      // Normalize for sorting: days 30,31 come before 1-14 in 30th cutoff
      const normalize = day => {
        if (cutoff === CUTOFFS.THIRTIETH && day <= 14) return day + 31
        return day
      }
      return normalize(a.deadlineDay) - normalize(b.deadlineDay)
    })
}