'use client'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { Wallet, Landmark, CheckCircle2 } from 'lucide-react'
import { balance, balanceTotales } from '@/data/dummy'
import { formatEUR } from '@/lib/utils'
import SectionTitle from '@/components/ui/SectionTitle'
import KPICard from '@/components/ui/KPICard'
import ChartTooltip from '@/components/ui/ChartTooltip'

const activoData = [
  { name: 'Activo corriente', value: balanceTotales.activoCorriente, color: '#4A90D9' },
  { name: 'Activo no corriente', value: balanceTotales.activoNoCorriente, color: '#7C6AF7' },
]

const financiacionData = [
  { name: 'Pasivo corriente', value: balanceTotales.pasivoCorriente, color: 'rgba(224, 92, 92, 0.7)' },
  { name: 'Pasivo no corriente', value: balanceTotales.pasivoNoCorriente, color: '#F5A623' },
  { name: 'Patrimonio neto', value: balanceTotales.totalPatrimonio, color: '#34C88A' },
]

export default function BalanceView() {
  const cuadra = balanceTotales.totalActivo === balanceTotales.totalPasivoPatrimonio

  return (
    <div className="space-y-6">
      {/* Header KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-2xl">
        <KPICard
          label="Total Activo"
          value={formatEUR(balanceTotales.totalActivo)}
          trend={11.5}
          trendLabel="vs 2023"
          accentColor="#4A90D9"
          icon={<Landmark size={18} />}
        />
        <KPICard
          label="Patrimonio Neto"
          value={formatEUR(balanceTotales.totalPatrimonio)}
          trend={171.5}
          trendLabel="vs 2023"
          accentColor="#7C6AF7"
          icon={<Wallet size={18} />}
        />
      </div>

      {/* 3 columnas */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Activo */}
        <BalanceColumn pill="ACTIVO" pillColor="#34C88A">
          <SubGroup
            label="Activo Corriente"
            total={balanceTotales.activoCorriente}
            rows={balance.activo.corriente}
          />
          <SubGroup
            label="Activo No Corriente"
            total={balanceTotales.activoNoCorriente}
            rows={balance.activo.noCorriente}
          />
          <ColumnTotal label="Total Activo" value={balanceTotales.totalActivo} color="#4A90D9" />
        </BalanceColumn>

        {/* Pasivo */}
        <BalanceColumn pill="PASIVO" pillColor="#E05C5C">
          <SubGroup
            label="Pasivo Corriente"
            total={balanceTotales.pasivoCorriente}
            rows={balance.pasivo.corriente}
          />
          <SubGroup
            label="Pasivo No Corriente"
            total={balanceTotales.pasivoNoCorriente}
            rows={balance.pasivo.noCorriente}
          />
          <ColumnTotal label="Total Pasivo" value={balanceTotales.totalPasivo} color="#E05C5C" />
        </BalanceColumn>

        {/* Patrimonio */}
        <BalanceColumn pill="PATRIMONIO NETO" pillColor="#7C6AF7">
          <SubGroup
            label="Fondos propios"
            total={balanceTotales.totalPatrimonio}
            rows={balance.patrimonio.partidas}
          />
          <ColumnTotal
            label="Total Patrimonio Neto"
            value={balanceTotales.totalPatrimonio}
            color="#7C6AF7"
          />
          {cuadra && (
            <div className="mt-3 flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--accent-green)' }}>
              <CheckCircle2 size={14} />
              Balance cuadra: Activo = Pasivo + PN
            </div>
          )}
        </BalanceColumn>
      </div>

      {/* Gráficos donut */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DonutCard
          title="Estructura del Activo"
          subtitle="Corriente vs No corriente"
          data={activoData}
        />
        <DonutCard
          title="Estructura de Financiación"
          subtitle="Pasivo y patrimonio neto"
          data={financiacionData}
        />
      </div>
    </div>
  )
}

function BalanceColumn({
  pill,
  pillColor,
  children,
}: {
  pill: string
  pillColor: string
  children: React.ReactNode
}) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
    >
      <span
        className="inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide"
        style={{ color: pillColor, background: `${pillColor}1f`, border: `1px solid ${pillColor}55` }}
      >
        {pill}
      </span>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  )
}

function SubGroup({
  label,
  total,
  rows,
}: {
  label: string
  total: number
  rows: { cuenta: string; importe: number }[]
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <p
          className="text-[11px] font-semibold uppercase"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.06em' }}
        >
          {label}
        </p>
        <span className="font-financial text-[12px]" style={{ color: 'var(--text-secondary)' }}>
          {formatEUR(total)}
        </span>
      </div>
      <div className="space-y-0.5">
        {rows.map((row, i) => (
          <div
            key={row.cuenta}
            className="flex items-center justify-between rounded px-2 py-1.5 text-[13px]"
            style={{ background: i % 2 === 1 ? 'var(--bg-surface-2)' : 'transparent' }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>{row.cuenta}</span>
            <span className="font-financial" style={{ color: 'var(--text-primary)' }}>
              {formatEUR(row.importe)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ColumnTotal({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div
      className="flex items-center justify-between rounded-lg px-3 py-2.5"
      style={{ background: `${color}1f` }}
    >
      <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
        {label}
      </span>
      <span className="font-financial font-semibold" style={{ color }}>
        {formatEUR(value)}
      </span>
    </div>
  )
}

function DonutCard({
  title,
  subtitle,
  data,
}: {
  title: string
  subtitle: string
  data: { name: string; value: number; color: string }[]
}) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
    >
      <SectionTitle title={title} subtitle={subtitle} />
      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              stroke="none"
            >
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="w-full space-y-2 sm:w-auto sm:min-w-[160px]">
          {data.map((d) => (
            <div key={d.name} className="flex items-center justify-between gap-3 text-[12px]">
              <span className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <span
                  className="inline-block rounded-full"
                  style={{ width: 10, height: 10, background: d.color }}
                />
                {d.name}
              </span>
              <span className="font-financial" style={{ color: 'var(--text-primary)' }}>
                {formatEUR(d.value, true)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
