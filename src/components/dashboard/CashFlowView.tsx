'use client'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Waves, PiggyBank, ArrowUpRight } from 'lucide-react'
import { cashFlowMensual, cashFlowResumen, cashFlowAcumulado } from '@/data/dummy'
import { formatEUR } from '@/lib/utils'
import SectionTitle from '@/components/ui/SectionTitle'
import KPICard from '@/components/ui/KPICard'
import ChartTooltip from '@/components/ui/ChartTooltip'

export default function CashFlowView() {
  return (
    <div className="space-y-6">
      {/* Header KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KPICard
          label="Flujo operativo neto"
          value={formatEUR(cashFlowResumen.flujoOperativo)}
          trend={21.6}
          trendLabel="vs 2023"
          accentColor="#34C88A"
          icon={<Waves size={18} />}
        />
        <KPICard
          label="Saldo final 2024"
          value={formatEUR(cashFlowResumen.saldoFinalAnio)}
          trend={270.7}
          trendLabel="vs inicio"
          accentColor="#4A90D9"
          icon={<PiggyBank size={18} />}
        />
        <KPICard
          label="Variación vs inicio"
          value={`+${formatEUR(cashFlowResumen.flujoNeto)}`}
          trend={100}
          trendLabel="flujo neto"
          accentColor="#7C6AF7"
          icon={<ArrowUpRight size={18} />}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-10">
        {/* Gráficos principales — 70% */}
        <div className="space-y-6 lg:col-span-7">
          {/* Cobros vs Pagos */}
          <div
            className="rounded-xl p-5"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
          >
            <SectionTitle title="Cobros vs Pagos" subtitle="Flujo de caja mensual · 2024" />
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={cashFlowMensual} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gCobros" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34C88A" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#34C88A" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gPagos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E05C5C" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#E05C5C" stopOpacity={0} />
                    </linearGradient>
                  </defs>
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
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="cobros"
                    name="Cobros"
                    stroke="#34C88A"
                    strokeWidth={2}
                    fill="url(#gCobros)"
                  />
                  <Area
                    type="monotone"
                    dataKey="pagos"
                    name="Pagos"
                    stroke="#E05C5C"
                    strokeWidth={2}
                    fill="url(#gPagos)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Flujo neto mensual */}
          <div
            className="rounded-xl p-5"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
          >
            <SectionTitle title="Flujo neto mensual" subtitle="Meses con flujo negativo en rojo" />
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={cashFlowMensual} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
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
                  <Bar dataKey="neto" name="Flujo neto" radius={[3, 3, 0, 0]}>
                    {cashFlowMensual.map((m, i) => (
                      <Cell key={i} fill={m.neto >= 0 ? '#34C88A' : '#E05C5C'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Panel derecho — 30% */}
        <div className="lg:col-span-3">
          <div
            className="rounded-xl p-5"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}
          >
            <h3
              className="mb-3 text-[13px] font-semibold uppercase"
              style={{ color: 'var(--text-secondary)', letterSpacing: '0.06em' }}
            >
              Resumen del año
            </h3>
            <ResumenRow label="Cobros totales" value={cashFlowResumen.cobrosTotal} />
            <ResumenRow label="Pagos totales" value={cashFlowResumen.pagosTotal} />
            <ResumenRow label="Flujo operativo" value={cashFlowResumen.flujoOperativo} />
            <ResumenRow label="Flujo inversor" value={cashFlowResumen.flujoInversor} />
            <ResumenRow label="Flujo financiador" value={cashFlowResumen.flujoFinanciador} />
            <div
              className="mt-2 flex items-center justify-between rounded-lg px-3 py-2.5"
              style={{ background: 'rgba(52, 200, 138, 0.12)' }}
            >
              <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Flujo neto
              </span>
              <span className="font-financial font-semibold" style={{ color: 'var(--accent-green)' }}>
                {formatEUR(cashFlowResumen.flujoNeto)}
              </span>
            </div>

            <div className="my-4" style={{ height: 1, background: 'var(--bg-border)' }} />

            <h3
              className="mb-2 text-[13px] font-semibold uppercase"
              style={{ color: 'var(--text-secondary)', letterSpacing: '0.06em' }}
            >
              Saldo acumulado
            </h3>
            <ResponsiveContainer width="100%" height={90}>
              <LineChart data={cashFlowAcumulado} margin={{ top: 5, right: 4, left: 4, bottom: 0 }}>
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="saldo"
                  name="Saldo"
                  stroke="#7C6AF7"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-2 flex items-center justify-between text-[12px]">
              <span style={{ color: 'var(--text-muted)' }}>
                Inicio:{' '}
                <span className="font-financial" style={{ color: 'var(--accent-red)' }}>
                  {formatEUR(cashFlowResumen.saldoInicioAnio)}
                </span>
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                Fin:{' '}
                <span className="font-financial" style={{ color: 'var(--accent-green)' }}>
                  {formatEUR(cashFlowResumen.saldoFinalAnio)}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ResumenRow({ label, value }: { label: string; value: number }) {
  const negative = value < 0
  return (
    <div className="flex items-center justify-between py-1.5 text-[13px]">
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span
        className="font-financial"
        style={{ color: negative ? 'var(--accent-red)' : 'var(--text-primary)' }}
      >
        {formatEUR(value)}
      </span>
    </div>
  )
}
