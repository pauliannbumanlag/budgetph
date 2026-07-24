import { createBrowserRouter } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage'
import BillsPage from '../pages/BillsPage'
import PaydayPage from '../pages/PaydayPage'
import LoansPage from '../pages/LoansPage'
import LoanDetailPage from '../pages/LoanDetailPage'
import SavingsPage from '../pages/SavingsPage'
import SettingsPage from '../pages/SettingsPage'
import AppLayout from '../components/shared/AppLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'bills', element: <BillsPage /> },
      { path: 'payday', element: <PaydayPage /> },
      { path: 'loans', element: <LoansPage /> },
      { path: 'loans/:id', element: <LoanDetailPage /> },
      { path: 'savings', element: <SavingsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])