import { Outlet, NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Receipt,
  CalendarCheck,
  CreditCard,
  PiggyBank,
  Settings,
} from 'lucide-react'

const navItems = [
  { to: '/',        icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/bills',   icon: Receipt,         label: 'Bills'     },
  { to: '/payday',  icon: CalendarCheck,   label: 'Payday'    },
  { to: '/loans',   icon: CreditCard,      label: 'Loans'     },
  { to: '/savings', icon: PiggyBank,       label: 'Savings'   },
  { to: '/settings',icon: Settings,        label: 'Settings'  },
]

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Top header — mobile */}
      <header className="bg-white border-b px-4 py-3 flex items-center
                         justify-between sticky top-0 z-10">
        <h1 className="text-lg font-bold text-primary-600">💰 BudgetPH</h1>
      </header>

      {/* Page content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom navigation — mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t
                      flex justify-around py-2 z-10">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg
               transition-colors text-xs
               ${isActive
                 ? 'text-primary-600 font-medium'
                 : 'text-gray-500 hover:text-gray-700'
               }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

    </div>
  )
}

export default AppLayout