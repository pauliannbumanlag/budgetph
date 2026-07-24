import { format, addMonths } from 'date-fns'
import { CUTOFFS } from '../constants'

/**
 * Returns the default cutoff based on today's date
 * If today is the 1st-14th → 30th cutoff (paying bills from last period)
 * If today is 15th-31st → 15th cutoff
 */
export function getDefaultCutoff() {
  const day = new Date().getDate()
  return day >= 15 ? CUTOFFS.FIFTEENTH : CUTOFFS.THIRTIETH
}

/**
 * Generates all payment dates for a loan
 * Alternates between 15th and 30th of each month
 * @param {string} startDate - ISO date string e.g. "2026-01-15"
 * @param {number} termMonths - loan term in months
 * @returns {Array<{date: string, cutoff: string}>}
 */
export function generatePaymentDates(startDate, termMonths) {
  const dates = []
  const start = new Date(startDate)
  const startDay = start.getDate()

  // Determine which cutoff comes first based on start date
  const startsOn15th = startDay === 15

  for (let month = 0; month < termMonths; month++) {
    const baseDate = addMonths(start, month)
    const year = baseDate.getFullYear()
    const monthNum = baseDate.getMonth()

    if (startsOn15th) {
      dates.push({
        date: format(new Date(year, monthNum, 15), 'yyyy-MM-dd'),
        cutoff: CUTOFFS.FIFTEENTH,
      })
      dates.push({
        date: format(new Date(year, monthNum, 30), 'yyyy-MM-dd'),
        cutoff: CUTOFFS.THIRTIETH,
      })
    } else {
      dates.push({
        date: format(new Date(year, monthNum, 30), 'yyyy-MM-dd'),
        cutoff: CUTOFFS.THIRTIETH,
      })
      dates.push({
        date: format(new Date(year, monthNum + 1, 15), 'yyyy-MM-dd'),
        cutoff: CUTOFFS.FIFTEENTH,
      })
    }
  }

  return dates
}

/**
 * Formats a date string for display
 * @param {string} dateStr - ISO date string
 * @returns {string} e.g. "Jun 15, 2026"
 */
export function formatDate(dateStr) {
  return format(new Date(dateStr), 'MMM d, yyyy')
}