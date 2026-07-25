import { Plus } from 'lucide-react'
import { useLoans } from '../features/loans/hooks/useLoans'
import LoanCard from '../features/loans/components/LoanCard'
import LoanForm from '../features/loans/components/LoanForm'
import ConfirmDialog from '../components/ui/ConfirmDialog'

function LoansPage() {
  const {
    loans,
    editingLoan,
    isModalOpen,
    deleteConfirm,
    handleOpenAdd,
    handleOpenEdit,
    handleCloseModal,
    handleSave,
    handleDeleteRequest,
    handleDeleteConfirm,
    handleDeleteCancel,
  } = useLoans()

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Loans</h1>
          <p className="text-sm text-gray-500">
            {loans.length} loan{loans.length !== 1 ? 's' : ''} tracked
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2"
                onClick={handleOpenAdd}>
          <Plus size={16} />
          Add Loan
        </button>
      </div>

      {loans.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🏦</p>
          <p className="font-semibold text-gray-700">No loans tracked</p>
          <p className="text-sm text-gray-500 mt-1 mb-4">
            Add a loan to auto-generate your payment schedule
          </p>
          <button className="btn-primary" onClick={handleOpenAdd}>
            Add your first loan
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {loans.map((loan) => (
            <LoanCard
              key={loan.id}
              loan={loan}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteRequest}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <LoanForm
          loan={editingLoan}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}

      {deleteConfirm && (
        <ConfirmDialog
          title="Delete Loan"
          message={`Delete "${deleteConfirm.name}" and all its payment history?`}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}
    </div>
  )
}

export default LoansPage