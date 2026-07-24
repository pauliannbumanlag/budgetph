import { Plus } from 'lucide-react'
import { useBills } from '../features/bills/hooks/useBills'
import BillCard from '../features/bills/components/BillCard'
import BillForm from '../features/bills/components/BillForm'
import ConfirmDialog from '../components/ui/ConfirmDialog'

function BillsPage() {
  const {
    activeBills,
    inactiveBills,
    editingBill,
    isModalOpen,
    deleteConfirm,
    handleOpenAdd,
    handleOpenEdit,
    handleCloseModal,
    handleSave,
    handleDeleteRequest,
    handleDeleteConfirm,
    handleDeleteCancel,
    toggleActive,
  } = useBills()

  return (
    <div className="p-4 max-w-lg mx-auto">

      {/* Page header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Bills</h1>
          <p className="text-sm text-gray-500">
            {activeBills.length} active bill{activeBills.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2"
                onClick={handleOpenAdd}>
          <Plus size={16} />
          Add Bill
        </button>
      </div>

      {/* Active bills */}
      {activeBills.length === 0 && inactiveBills.length === 0 ? (
        // Empty state
        <div className="text-center py-16">
          <p className="text-4xl mb-3">📋</p>
          <p className="font-semibold text-gray-700">No bills yet</p>
          <p className="text-sm text-gray-500 mt-1 mb-4">
            Add your recurring bills to get started
          </p>
          <button className="btn-primary" onClick={handleOpenAdd}>
            Add your first bill
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {activeBills.map((bill) => (
            <BillCard
              key={bill.id}
              bill={bill}
              onEdit={handleOpenEdit}
              onToggleActive={toggleActive}
              onDelete={handleDeleteRequest}
            />
          ))}

          {/* Inactive bills section */}
          {inactiveBills.length > 0 && (
            <>
              <p className="text-xs font-medium text-gray-400 uppercase
                            tracking-wider mt-4 mb-1">
                Inactive Bills
              </p>
              {inactiveBills.map((bill) => (
                <BillCard
                  key={bill.id}
                  bill={bill}
                  onEdit={handleOpenEdit}
                  onToggleActive={toggleActive}
                  onDelete={handleDeleteRequest}
                />
              ))}
            </>
          )}
        </div>
      )}

      {/* Modals */}
      {isModalOpen && (
        <BillForm
          bill={editingBill}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}

      {deleteConfirm && (
        <ConfirmDialog
          title="Delete Bill"
          message={`Are you sure you want to delete "${deleteConfirm.name}"? This cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}
    </div>
  )
}

export default BillsPage