import { useState, useCallback } from 'react'
import useBillsStore from '../store/billsStore'
import { validateBill } from '../utils/billSchema'

/**
 * Encapsulates all Bills feature logic
 * Components import this hook instead of the store directly
 */
export function useBills() {
  const { bills, addBill, updateBill, deleteBill, toggleActive } =
    useBillsStore()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBill, setEditingBill] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  // Derived — computed from bills array, never stored
  const activeBills = bills.filter((b) => b.isActive)
  const inactiveBills = bills.filter((b) => !b.isActive)

  const handleOpenAdd = useCallback(() => {
    setEditingBill(null)      // null = adding new
    setIsModalOpen(true)
  }, [])

  const handleOpenEdit = useCallback((bill) => {
    setEditingBill(bill)      // bill object = editing existing
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setEditingBill(null)
  }, [])

  const handleSave = useCallback((formData) => {
    const errors = validateBill(formData)
    if (Object.keys(errors).length > 0) return errors

    if (editingBill) {
      updateBill(editingBill.id, formData)
    } else {
      addBill(formData)
    }

    handleCloseModal()
    return {}  // empty errors = success
  }, [editingBill, addBill, updateBill, handleCloseModal])

  const handleDeleteRequest = useCallback((bill) => {
    setDeleteConfirm(bill)
  }, [])

  const handleDeleteConfirm = useCallback(() => {
    if (deleteConfirm) {
      deleteBill(deleteConfirm.id)
      setDeleteConfirm(null)
    }
  }, [deleteConfirm, deleteBill])

  const handleDeleteCancel = useCallback(() => {
    setDeleteConfirm(null)
  }, [])

  return {
    // Data
    bills,
    activeBills,
    inactiveBills,
    editingBill,

    // UI state
    isModalOpen,
    deleteConfirm,

    // Actions
    handleOpenAdd,
    handleOpenEdit,
    handleCloseModal,
    handleSave,
    handleDeleteRequest,
    handleDeleteConfirm,
    handleDeleteCancel,
    toggleActive,
  }
}