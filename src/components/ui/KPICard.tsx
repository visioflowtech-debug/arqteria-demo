import { ArrowUp, ArrowDown } from 'lucide-react'

interface KPICardProps {
  label: string
  value: string
  subValue?: string
  trend?: number // positivo = verde, negativo = rojo
  trendLabel?: string
  accentColor?: string // hex, default --accent-purple
  icon?: React.ReactNode
}

export default function KPICard({
  label,
  value,
  subValue,
  trend,
  trendLabel,
  accentColor = '#7C6AF7',
  icon,
}: KPICardProps) {
  const hasTrend = trend !== undefined
  const positive = (trend ?? 0) >= 0
  const trendColor = positive ? 'var(--accent-green)' : 'var(--accent-red)'

  return (
    <div
      className="animate-card relative overflow-hidden"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--bg-border)',
        borderRadius: 12,
        padding: '20px 24px',
        boxShadow: '0 4px 24px rgba(124, 106, 247, 0.08)',
      }}
    >
      {/* Línea de acento superior */}
      <div
        className="absolute left-0 top-0 h-[3px] w-full"
        style={{ background: accentColor }}
      />

      <div className="flex items-start justify-between">
        <p
          className="text-[11px] font-medium uppercase"
          style={{ color: 'var(--text-secondary)', letterSpacing: '0.08em' }}
        >
          {label}
        </p>
        {icon && <span style={{ color: accentColor }}>{icon}</span>}
      </div>

      <div
        className="font-financial mt-3"
        style={{ fontSize: 30, color: 'var(--text-primary)', lineHeight: 1.1 }}
      >
        {value}
      </div>

      {subValue && (
        <p className="mt-1 text-[12px]" style={{ color: 'var(--text-muted)' }}>
          {subValue}
        </p>
      )}

      {hasTrend && (
        <div className="mt-3 flex items-center gap-1.5 text-[13px]" style={{ color: trendColor }}>
          {positive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          <span className="font-financial font-medium">
            {positive ? '+' : ''}
            {trend!.toFixed(1)}%
          </span>
          {trendLabel && (
            <span style={{ color: 'var(--text-muted)' }}>{trendLabel}</span>
          )}
        </div>
      )}
    </div>
  )
}
