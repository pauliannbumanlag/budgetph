import { useNavigate } from 'react-router-dom'
import { CalendarCheck } from 'lucide-react'
import { useDashboard } from '../features/dashboard/hooks/useDashboard'
import SummaryCard from '../features/dashboard/components/SummaryCard'
import UpcomingBillsList from '../features/dashboard/components/UpcomingBillsList'
import LoanOverviewList from '../features/dashboard/components/LoanOverviewList'
import QuickStats from '../features/dashboard/components/QuickStats'
import { format } from 'date-fns'

function DashboardPage() {
  const navigate = useNavigate()
  const {
    cutoff,
    totalFunds,
    totalBills,
    totalPaid,
    expectedRemaining,
    actualRemaining,
    upcomingBills,
    loansSummary,
    totalLoanBalance,
    monthlyBillsTotal,
    activeBillsCount,
  } = useDashboard()

  const getHighlight = (value) =>
    value > 0 ? 'positive' : value < 0 ? 'negative' : null

  return (
    <div className="p-4 max-w-lg mx-auto flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">
            {format(new Date(), 'MMMM yyyy')} · {cutoff} cutoff
          </p>
        </div>
        <button
          onClick={() => navigate('/payday')}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <CalendarCheck size={15} />
          Payday
        </button>
      </div>

      {/* Summary cards — 2×2 grid */}
      <div className="grid grid-cols-2 gap-3">
        <SummaryCard label="Total Funds"    value={totalFunds} />
        <SummaryCard label="Bills This Cutoff" value={totalBills} />
        <SummaryCard label="Paid So Far"    value={totalPaid} />
        <SummaryCard
          label="Actual Remaining"
          value={actualRemaining}
          highlight={getHighlight(actualRemaining)}
        />
      </div>

      {/* Expected remaining — full width, prominent */}
      <div className={`
        card flex items-center justify-between
        ${expectedRemaining >= 0
          ? 'bg-green-50 border-green-200'
          : 'bg-red-50 border-red-200'
        }
      `}>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide
                        text-gray-500">
            Expected Remaining
          </p>
          <p className={`text-2xl font-bold ${
            expectedRemaining >= 0 ? 'text-green-700' : 'text-red-700'
          }`}>
            {expectedRemaining >= 0 ? '+' : ''}
            {new Intl.NumberFormat('en-PH', {
              style: 'currency',
              currency: 'PHP',
            }).format(expectedRemaining)}
          </p>
        </div>
        <span className="text-3xl">
          {expectedRemaining >= 0 ? '🟢' : '🔴'}
        </span>
      </div>

      {/* Quick stats */}
      <QuickStats
        monthlyBillsTotal={monthlyBillsTotal}
        activeBillsCount={activeBillsCount}
        totalLoanBalance={totalLoanBalance}
      />

      {/* Upcoming bills */}
      <div>
        <h2 className="text-sm font-semibold text-gray-700 mb-2">
          Upcoming Bills
        </h2>
        <UpcomingBillsList bills={upcomingBills} />
      </div>

      {/* Loan overview */}
      {loansSummary.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-2">
            Loans
          </h2>
          <LoanOverviewList loansSummary={loansSummary} />
        </div>
      )}

    </div>
  )
}

export default DashboardPage