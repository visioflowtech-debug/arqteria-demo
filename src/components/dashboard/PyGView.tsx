'use client'
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { TrendingUp, Banknote, Wallet } from 'lucide-react'
import { pygMensual, pygResumen, pygDesglose } from '@/data/dummy'
import { formatEUR } from '@/lib/utils'
import SectionTitle from '@/components/ui/SectionTitle'
import PeriodSelector from '@/components/ui/PeriodSelector'
import KPICard from '@/components/ui/KPICard'
import ChartTooltip from '@/components/ui/ChartTooltip'

export default function PyGView() {
  const ingresos = pygDesglose.filter((d) => d.tipo === 'ingreso')
  const gastos = pygDesglose.filter((d) => d.tipo === 'gasto')

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Columna izquierda — 60% */}
      <div className="lg:col-span-3">
        <div
          className="rounded-xl p-5"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <SectionTitle
              title="Cuenta de Resultados"
              subtitle="Ingresos, gastos y resultado mensual · 2024"
            />
            <PeriodSelector />
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={pygMensual} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A3349" vertical={false} />
              <XAxis
                dataKey="mes"
                tick={{ fill: '#4F5A72', fontSize: 12 }}
                axisLine={{ stroke: '#2A3349' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#4F5A72', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatEUR(v, true)}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(124,106,247,0.06)' }} />
              <Bar dataKey="ingresos" name="Ingresos" fill="#4A90D9" fillOpacity={0.8} radius={[3, 3, 0, 0]} />
              <Bar dataKey="gastos" name="Gastos" fill="#E05C5C" fillOpacity={0.6} radius={[3, 3, 0, 0]} />
              <Line
                type="monotone"
                dataKey="resultado"
                name="Resultado"
                stroke="#34C88A"
                strokeWidth={2}
                dot={{ r: 3, fill: '#34C88A' }}
                activeDot={{ r: 5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>

          {/* Leyenda */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-[12px]">
            <LegendItem color="#4A90D9" label="Ingresos" />
            <LegendItem color="#E05C5C" label="Gastos" />
            <LegendItem color="#34C88A" label="Resultado" />
          </div>
        </div>
      </div>

      {/* Columna derecha — 40% */}
      <div className="flex flex-col gap-4 lg:col-span-2">
        <KPICard
          label="Ingresos totales"
          value={formatEUR(pygResumen.ingresosTotales)}
          trend={14.2}
          trendLabel="vs 2023"
          accentColor="#4A90D9"
          icon={<Banknote size={18} />}
        />
        <KPICard
          label="Resultado operativo"
          value={formatEUR(pygResumen.resultadoOperativo)}
          trend={18.4}
          trendLabel="vs 2023"
          accentColor="#34C88A"
          icon={<TrendingUp size={18} />}
        />
        <KPICard
          label="Resultado neto"
          value={formatEUR(pygResumen.resultadoNeto)}
          trend={18.4}
          trendLabel="vs 2023"
          accentColor="#7C6AF7"
          icon={<Wallet size={18} />}
        />

        {/* Desglose */}
        <div
          className="rounded-xl p-4"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
        >
          <h3
            className="mb-3 text-[13px] font-semibold uppercase"
            style={{ color: 'var(--text-secondary)', letterSpacing: '0.06em' }}
          >
            Desglose
          </h3>

          <div className="max-h-[280px] overflow-y-auto pr-1">
            <GroupHeader label="Ingresos" />
            {ingresos.map((row, i) => (
              <DesgloseRow key={row.concepto} alt={i % 2 === 1} concepto={row.concepto}>
                <span className="font-financial" style={{ color: 'var(--accent-green)' }}>
                  {formatEUR(row.importe)}
                </span>
              </DesgloseRow>
            ))}

            <GroupHeader label="Gastos" />
            {gastos.map((row, i) => (
              <DesgloseRow key={row.concepto} alt={i % 2 === 1} concepto={row.concepto}>
                <span className="font-financial" style={{ color: 'var(--text-secondary)' }}>
                  {formatEUR(row.importe)}
                </span>
              </DesgloseRow>
            ))}
          </div>

          {/* Resultado neto resaltado */}
          <div
            className="mt-2 flex items-center justify-between rounded-lg px-3 py-2.5"
            style={{ background: 'rgba(124, 106, 247, 0.12)' }}
          >
            <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              Resultado neto
            </span>
            <span className="font-financial font-semibold" style={{ color: 'var(--accent-purple)' }}>
              {formatEUR(pygResumen.resultadoNeto)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
      <span className="inline-block rounded-full" style={{ width: 10, height: 10, background: color }} />
      {label}
    </span>
  )
}

function GroupHeader({ label }: { label: string }) {
  return (
    <p
      className="mb-1 mt-2 text-[11px] font-semibold uppercase"
      style={{ color: 'var(--text-muted)', letterSpacing: '0.06em' }}
    >
      {label}
    </p>
  )
}

function DesgloseRow({
  concepto,
  alt,
  children,
}: {
  concepto: string
  alt: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className="flex items-center justify-between rounded px-2 py-1.5 text-[13px]"
      style={{ background: alt ? 'var(--bg-surface-2)' : 'transparent' }}
    >
      <span style={{ color: 'var(--text-secondary)' }}>{concepto}</span>
      {children}
    </div>
  )
}
