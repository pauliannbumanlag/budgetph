import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import { createBill } from '../utils/billSchema'
import { STORAGE_KEYS } from '../../../constants'

const useBillsStore = create(
  persist(
    (set, get) => ({

      // ── State ──────────────────────────────────────────
      bills: [],

      // ── Actions ────────────────────────────────────────

      /**
       * Adds a new bill to the store
       * @param {object} formData - raw form values
       */
      addBill: (formData) => {
        const newBill = createBill({
          ...formData,
          amount: Number(formData.amount),
          deadlineDay: Number(formData.deadlineDay),
          savePercent: formData.type === 'Split'
            ? Number(formData.savePercent)
            : null,
        })

        set((state) => ({
          bills: [...state.bills, newBill],
        }))
      },

      /**
       * Updates an existing bill by ID
       * @param {string} id
       * @param {object} formData - updated form values
       */
      updateBill: (id, formData) => {
        set((state) => ({
          bills: state.bills.map((bill) =>
            bill.id === id
              ? {
                  ...bill,
                  ...formData,
                  amount: Number(formData.amount),
                  deadlineDay: Number(formData.deadlineDay),
                  savePercent: formData.type === 'Split'
                    ? Number(formData.savePercent)
                    : null,
                  updatedAt: new Date().toISOString(),
                }
              : bill
          ),
        }))
      },

      /**
       * Soft delete — sets isActive to false
       * Hard delete is available but rarely used
       * @param {string} id
       */
      deactivateBill: (id) => {
        set((state) => ({
          bills: state.bills.map((bill) =>
            bill.id === id
              ? { ...bill, isActive: false, updatedAt: new Date().toISOString() }
              : bill
          ),
        }))
      },

      /**
       * Permanently removes a bill — use with caution
       * @param {string} id
       */
      deleteBill: (id) => {
        set((state) => ({
          bills: state.bills.filter((bill) => bill.id !== id),
        }))
      },

      /**
       * Toggles the isActive flag
       * @param {string} id
       */
      toggleActive: (id) => {
        set((state) => ({
          bills: state.bills.map((bill) =>
            bill.id === id
              ? {
                  ...bill,
                  isActive: !bill.isActive,
                  updatedAt: new Date().toISOString(),
                }
              : bill
          ),
        }))
      },

      // ── Selectors (derived data) ────────────────────────
      // These aren't stored — they compute from state on demand

      getActiveBills: () => {
        return get().bills.filter((bill) => bill.isActive)
      },

      getBillById: (id) => {
        return get().bills.find((bill) => bill.id === id)
      },

    }),

    // Persist config
    {
      name: STORAGE_KEYS.BILLS,
    }
  )
)

export default useBillsStore