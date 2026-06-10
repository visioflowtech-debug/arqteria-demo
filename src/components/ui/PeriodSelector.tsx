'use client'
import { useState } from 'react'

const PERIODS = ['Mensual', 'Trimestral', 'Anual'] as const
type Period = (typeof PERIODS)[number]

export default function PeriodSelector() {
  const [active, setActive] = useState<Period>('Mensual')
  const [toast, setToast] = useState(false)

  const handleClick = (p: Period) => {
    setActive(p)
    if (p !== 'Mensual') {
      setToast(true)
      window.setTimeout(() => setToast(false), 2400)
    }
  }

  return (
    <div className="relative flex items-center gap-1.5">
      {PERIODS.map((p) => {
        const isActive = p === active
        return (
          <button
            key={p}
            onClick={() => handleClick(p)}
            className="rounded-full px-3 py-1 text-[12px] transition-colors"
            style={{
              background: isActive ? 'rgba(124, 106, 247, 0.2)' : 'transparent',
              border: isActive
                ? '1px solid var(--accent-purple)'
                : '1px solid transparent',
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            {p}
          </button>
        )
      })}

      {toast && (
        <div
          className="absolute right-0 top-full z-20 mt-2 whitespace-nowrap rounded-lg px-3 py-2 text-[12px] shadow-lg"
          style={{
            background: 'var(--bg-surface-2)',
            border: '1px solid var(--bg-border)',
            color: 'var(--text-primary)',
          }}
        >
          Disponible en la versión de producción
        </div>
      )}
    </div>
  )
}
