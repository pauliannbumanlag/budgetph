import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import { STORAGE_KEYS, CUTOFFS } from '../../../constants'
import { getBillsForCutoff, computeCutoffAmount, resolveBillType } from '../../../utils/calculations'

const usePaydayStore = create(
  persist(
    (set, get) => ({

      // ── State ──────────────────────────────────────────
      sessions: [],
      activeSessionId: null,

      // ── Actions ────────────────────────────────────────

      /**
       * Creates or resumes a payday session
       * If a session for this cutoff+date exists, resume it
       * Otherwise create a new one
       */
      initSession: (cutoff, cutoffDate, bills) => {
        const existing = get().sessions.find(
          (s) => s.cutoff === cutoff && s.cutoffDate === cutoffDate
        )

        if (existing) {
          set({ activeSessionId: existing.id })
          return
        }

        // Build entries from filtered bills
        const cutoffBills = getBillsForCutoff(bills, cutoff)
        const entries = cutoffBills.map((bill) => ({
          billId: bill.id,
          billName: bill.name,           // snapshot at session creation
          scheduledAmount: computeCutoffAmount(bill, cutoff),
          actualAmount: computeCutoffAmount(bill, cutoff),
          isPaid: false,
          type: resolveBillType(bill, cutoff),
          paymentMethod: bill.paymentMethod,
          isVariable: bill.isVariable,
        }))

        const newSession = {
          id: nanoid(),
          cutoff,
          cutoffDate,
          accounts: [
            { id: 'cash',     name: 'Cash',     balance: 0 },
            { id: 'maribank', name: 'Maribank',  balance: 0 },
            { id: 'pnb',      name: 'PNB',       balance: 0 },
            { id: 'maya',     name: 'Maya',      balance: 0 },
          ],
          entries,
          createdAt: new Date().toISOString(),
        }

        set((state) => ({
          sessions: [...state.sessions, newSession],
          activeSessionId: newSession.id,
        }))
      },

      /**
       * Updates an account balance in the active session
       */
      updateAccountBalance: (accountId, balance) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === state.activeSessionId
              ? {
                  ...s,
                  accounts: s.accounts.map((acc) =>
                    acc.id === accountId
                      ? { ...acc, balance: Number(balance) }
                      : acc
                  ),
                }
              : s
          ),
        }))
      },

      /**
       * Toggles a bill entry as paid/unpaid
       */
      toggleEntry: (billId) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === state.activeSessionId
              ? {
                  ...s,
                  entries: s.entries.map((entry) =>
                    entry.billId === billId
                      ? { ...entry, isPaid: !entry.isPaid }
                      : entry
                  ),
                }
              : s
          ),
        }))
      },

      /**
       * Updates the actual amount for a variable bill
       */
      updateEntryAmount: (billId, amount) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === state.activeSessionId
              ? {
                  ...s,
                  entries: s.entries.map((entry) =>
                    entry.billId === billId
                      ? { ...entry, actualAmount: Number(amount) }
                      : entry
                  ),
                }
              : s
          ),
        }))
      },

      // ── Selectors ──────────────────────────────────────

      getActiveSession: () => {
        const { sessions, activeSessionId } = get()
        return sessions.find((s) => s.id === activeSessionId) ?? null
      },

    }),
    { name: STORAGE_KEYS.PAYDAY_SESSIONS }
  )
)

export default usePaydayStore