import { formatEUR } from '@/lib/utils'

interface TooltipPayloadItem {
  name?: string
  value?: number
  color?: string
  dataKey?: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
  // Formato del valor: 'eur' (default) o 'raw' para mostrar tal cual
  format?: 'eur' | 'raw'
}

export default function ChartTooltip({
  active,
  payload,
  label,
  format = 'eur',
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div
      className="rounded-lg px-3 py-2 text-[12px] shadow-lg"
      style={{
        background: 'var(--bg-surface-2)',
        border: '1px solid var(--bg-border)',
        color: 'var(--text-primary)',
      }}
    >
      {label && (
        <p className="mb-1 font-medium" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </p>
      )}
      <div className="space-y-0.5">
        {payload.map((item, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <span
                className="inline-block rounded-full"
                style={{ width: 8, height: 8, background: item.color }}
              />
              {item.name}
            </span>
            <span className="font-financial" style={{ color: 'var(--text-primary)' }}>
              {format === 'eur'
                ? formatEUR(item.value ?? 0, true)
                : (item.value ?? 0).toLocaleString('es-ES')}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
