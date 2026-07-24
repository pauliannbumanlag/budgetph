/**
 * Formats a number as Philippine Peso
 * @param {number} amount
 * @returns {string} e.g. "₱1,234.56"
 */
export function formatPeso(amount) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount)
}

/**
 * Parses a peso string back to a number
 * @param {string} value e.g. "₱1,234.56" or "1234.56"
 * @returns {number}
 */
export function parsePeso(value) {
  return parseFloat(String(value).replace(/[₱,]/g, '')) || 0
}