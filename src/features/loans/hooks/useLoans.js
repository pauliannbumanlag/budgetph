import { useState, useCallback } from 'react'
import useLoansStore from '../store/loansStore'
import { validateLoan } from '../utils/loanSchema'

export function useLoans() {
  const { loans, addLoan, updateLoan, deleteLoan, getLoanSummary } =
    useLoansStore()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingLoan, setEditingLoan] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const handleOpenAdd = useCallback(() => {
    setEditingLoan(null)
    setIsModalOpen(true)
  }, [])

  const handleOpenEdit = useCallback((loan) => {
    setEditingLoan(loan)
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setEditingLoan(null)
  }, [])

  const handleSave = useCallback((formData) => {
    const errors = validateLoan(formData)
    if (Object.keys(errors).length > 0) return errors

    if (editingLoan) {
      updateLoan(editingLoan.id, formData)
    } else {
      addLoan(formData)
    }

    handleCloseModal()
    return {}
  }, [editingLoan, addLoan, updateLoan, handleCloseModal])

  const handleDeleteRequest = useCallback((loan) => {
    setDeleteConfirm(loan)
  }, [])

  const handleDeleteConfirm = useCallback(() => {
    if (deleteConfirm) {
      deleteLoan(deleteConfirm.id)
      setDeleteConfirm(null)
    }
  }, [deleteConfirm, deleteLoan])

  // Enrich loans with summary data for the list view
  const loansWithSummary = loans.map((loan) => ({
    ...loan,
    summary: getLoanSummary(loan.id),
  }))

  return {
    loans: loansWithSummary,
    editingLoan,
    isModalOpen,
    deleteConfirm,
    handleOpenAdd,
    handleOpenEdit,
    handleCloseModal,
    handleSave,
    handleDeleteRequest,
    handleDeleteConfirm: handleDeleteConfirm,
    handleDeleteCancel: () => setDeleteConfirm(null),
  }
}