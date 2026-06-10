'use client'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Sidebar, { type Tab } from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import PyGView from '@/components/dashboard/PyGView'
import BalanceView from '@/components/dashboard/BalanceView'
import CashFlowView from '@/components/dashboard/CashFlowView'
import RatiosView from '@/components/dashboard/RatiosView'

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('pyg')
  const [mobileOpen, setMobileOpen] = useState(false)

  const views: Record<Tab, React.ReactNode> = {
    pyg: <PyGView />,
    balance: <BalanceView />,
    cashflow: <CashFlowView />,
    ratios: <RatiosView />,
  }

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab)
    setMobileOpen(false)
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      {/* Sidebar desktop */}
      <div className="hidden md:block">
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      {/* Sidebar mobile (overlay) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full">
            <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
          </div>
        </div>
      )}

      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex items-center">
          {/* Botón hamburguesa solo en móvil */}
          <button
            className="md:hidden ml-3 p-2 rounded-lg"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex-1">
            <TopBar />
          </div>
        </div>
        <main className="flex-1 overflow-y-auto p-6">{views[activeTab]}</main>
      </div>
    </div>
  )
}
