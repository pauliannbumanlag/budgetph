import { format } from 'date-fns'
import { usePaydayTracker } from '../features/payday/hooks/usePaydayTracker'
import CutoffSelector from '../features/payday/components/CutoffSelector'
import FundsPanel from '../features/payday/components/FundsPanel'
import ChecklistRow from '../features/payday/components/ChecklistRow'
import PaydaySummary from '../features/payday/components/PaydaySummary'
import CompletionBanner from '../features/payday/components/CompletionBanner'

function PaydayPage() {
  const {
    session,
    cutoff,
    totalFunds,
    totalBills,
    totalPaid,
    remainingBills,
    expectedRemaining,
    actualRemaining,
    mayaTotal,
    nonMayaTotal,
    allPaid,
    handleCutoffChange,
    toggleEntry,
    updateAccountBalance,
    updateEntryAmount,
  } = usePaydayTracker()

  return (
    <div className="p-4 max-w-lg mx-auto flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Payday Tracker
          </h1>
          <p className="text-sm text-gray-500">
            {format(new Date(), 'MMMM yyyy')}
          </p>
        </div>
        <CutoffSelector
          cutoff={cutoff}
          onChange={handleCutoffChange}
        />
      </div>

      {/* Available Funds */}
      {session && (
        <FundsPanel
          accounts={session.accounts}
          totalFunds={totalFunds}
          onUpdateBalance={updateAccountBalance}
        />
      )}

      {/* Bill Checklist */}
      {session && session.entries.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-2xl mb-2">✅</p>
          <p className="font-medium text-gray-700">
            No bills for this cutoff
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Add bills in the Bills tab to see them here
          </p>
        </div>
      ) : allPaid ? (
        <CompletionBanner totalPaid={totalPaid} />
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3
                          border-b bg-gray-50">
            <h2 className="text-sm font-semibold text-gray-700">
              Bills This Cutoff
            </h2>
            <span className="text-xs text-gray-500">
              {session?.entries.filter((e) => e.isPaid).length}/
              {session?.entries.length} paid
            </span>
          </div>

          {session?.entries.map((entry) => (
            <ChecklistRow
              key={entry.billId}
              entry={entry}
              onToggle={toggleEntry}
              onUpdateAmount={updateEntryAmount}
            />
          ))}
        </div>
      )}

      {/* Summary */}
      {session && session.entries.length > 0 && (
        <PaydaySummary
          totalBills={totalBills}
          totalPaid={totalPaid}
          remainingBills={remainingBills}
          mayaTotal={mayaTotal}
          nonMayaTotal={nonMayaTotal}
          expectedRemaining={expectedRemaining}
          actualRemaining={actualRemaining}
        />
      )}

    </div>
  )
}

export default PaydayPage