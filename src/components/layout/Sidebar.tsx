'use client'
import { TrendingUp, Scale, Waves, BarChart3 } from 'lucide-react'
import { EMPRESA } from '@/data/dummy'
import { clsx } from '@/lib/utils'

export type Tab = 'pyg' | 'balance' | 'cashflow' | 'ratios'

interface SidebarProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const NAV: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'pyg', label: 'P&G', icon: <TrendingUp size={18} /> },
  { id: 'balance', label: 'Balance', icon: <Scale size={18} /> },
  { id: 'cashflow', label: 'Cash Flow', icon: <Waves size={18} /> },
  { id: 'ratios', label: 'Ratios', icon: <BarChart3 size={18} /> },
]

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside
      className="flex h-full flex-col"
      style={{
        width: 220,
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--bg-border)',
      }}
    >
      {/* Logo */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--gradient-brand)',
            }}
          />
          <span className="text-[17px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            Arqteria
          </span>
        </div>
        <p className="mt-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          Panel Financiero 2024
        </p>
      </div>

      <div style={{ height: 1, background: 'var(--bg-border)' }} />

      {/* Navegación */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {NAV.map((item) => {
            const active = item.id === activeTab
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={clsx(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                  )}
                  style={{
                    background: active ? 'rgba(124, 106, 247, 0.15)' : 'transparent',
                    borderLeft: active
                      ? '3px solid var(--accent-purple)'
                      : '3px solid transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 400,
                  }}
                  onMouseEnter={(e) => {
                    if (!active) e.currentTarget.style.background = 'var(--bg-surface-2)'
                  }}
                  onMouseLeave={(e) => {
                    if (!active) e.currentTarget.style.background = 'transparent'
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-5 py-4" style={{ borderTop: '1px solid var(--bg-border)' }}>
        <div className="flex items-center gap-2">
          <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            {EMPRESA.nombre}
          </span>
          <span
            className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase"
            style={{
              color: 'var(--accent-amber)',
              background: 'rgba(245, 166, 35, 0.12)',
              border: '1px solid rgba(245, 166, 35, 0.3)',
            }}
          >
            Demo
          </span>
        </div>
      </div>
    </aside>
  )
}
