'use client'
import { useEffect, useState } from 'react'
import { LineChart, Line, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, Target, Droplets, Percent, ArrowUp, ArrowDown } from 'lucide-react'
import { ratios } from '@/data/dummy'
import ChartTooltip from '@/components/ui/ChartTooltip'

interface RatioConfig {
  key: keyof typeof ratios
  title: string
  icon: React.ReactNode
  color: string
  // valor del ratio relativo a este máximo para la barra de progreso
  scaleMax: number
  // unidad de la variación: 'pp' (puntos porcentuales) o 'x'
  variacionUnidad: string
  referencia?: string
  // si la barra usa gradiente verde→rojo (endeudamiento)
  gradiente?: boolean
}

const CONFIG: RatioConfig[] = [
  {
    key: 'margenBruto',
    title: 'Margen Bruto',
    icon: <TrendingUp size={20} />,
    color: '#34C88A',
    scaleMax: 100,
    variacionUnidad: 'pp',
  },
  {
    key: 'rentabilidad',
    title: 'Rentabilidad Operativa',
    icon: <Target size={20} />,
    color: '#4A90D9',
    scaleMax: 100,
    variacionUnidad: 'pp',
  },
  {
    key: 'liquidez',
    title: 'Liquidez',
    icon: <Droplets size={20} />,
    color: '#7C6AF7',
    scaleMax: 3,
    variacionUnidad: 'x',
    referencia: 'Saludable > 1.5',
  },
  {
    key: 'endeudamiento',
    title: 'Endeudamiento',
    icon: <Percent size={20} />,
    color: '#F5A623',
    scaleMax: 100,
    variacionUnidad: 'pp',
    referencia: 'Objetivo < 65%',
    gradiente: true,
  },
]

export default function RatiosView() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {CONFIG.map((cfg, i) => (
        <RatioCard key={cfg.key} cfg={cfg} delay={i * 80} />
      ))}
    </div>
  )
}

function RatioCard({ cfg, delay }: { cfg: RatioConfig; delay: number }) {
  const r = ratios[cfg.key]
  const fillPct = Math.min(100, (r.valor / cfg.scaleMax) * 100)
  const [animPct, setAnimPct] = useState(0)

  useEffect(() => {
    const t = window.setTimeout(() => setAnimPct(fillPct), 60)
    return () => window.clearTimeout(t)
  }, [fillPct])

  // Variación: positiva en verde con flecha hacia arriba. En endeudamiento la
  // variación ya es negativa en los datos (bajar es bueno) y se muestra en verde.
  const positivo = r.interpretacion === 'positivo'
  const variacionColor = positivo ? 'var(--accent-green)' : 'var(--accent-red)'
  const variacionBaja = r.variacion < 0
  const sparkData = r.tendencia.map((v, idx) => ({ ano: r.anos[idx], valor: v }))

  const barBackground = cfg.gradiente
    ? 'linear-gradient(90deg, #34C88A 0%, #F5A623 60%, #E05C5C 100%)'
    : cfg.color

  return (
    <div
      className="rounded-xl p-6"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--bg-border)',
        boxShadow: '0 4px 24px rgba(124, 106, 247, 0.06)',
        animation: 'fadeInUp 0.4s ease-out both',
        animationDelay: `${delay}ms`,
      }}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="flex items-center justify-center rounded-lg"
          style={{ width: 40, height: 40, background: `${cfg.color}1f`, color: cfg.color }}
        >
          {cfg.icon}
        </div>
        <div>
          <h3
            className="text-[13px] font-semibold uppercase"
            style={{ color: 'var(--text-primary)', letterSpacing: '0.06em' }}
          >
            {cfg.title}
          </h3>
          <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            {r.descripcion}
          </p>
        </div>
      </div>

      {/* Valor + variación */}
      <div className="mt-5 flex items-end gap-3">
        <span className="font-financial leading-none" style={{ fontSize: 48, color: cfg.color }}>
          {r.valor}
          <span style={{ fontSize: 24 }}>{r.unidad}</span>
        </span>
        <span
          className="mb-1 flex items-center gap-1 text-[13px]"
          style={{ color: variacionColor }}
        >
          {variacionBaja ? <ArrowDown size={14} /> : <ArrowUp size={14} />}
          <span className="font-financial">
            {r.variacion > 0 ? '+' : ''}
            {r.variacion}
            {cfg.variacionUnidad}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>vs 2023</span>
        </span>
      </div>

      {/* Badge de referencia */}
      {cfg.referencia && (
        <div className="mt-3">
          <ReferenceBadge cfg={cfg} valor={r.valor} />
        </div>
      )}

      {/* Barra de progreso */}
      <div
        className="mt-4 w-full overflow-hidden"
        style={{ height: 6, borderRadius: 3, background: 'var(--bg-border)' }}
      >
        <div
          style={{
            height: '100%',
            width: `${animPct}%`,
            background: barBackground,
            borderRadius: 3,
            transition: 'width 0.6s ease-out',
          }}
        />
      </div>

      {/* Sparkline */}
      <div className="mt-5">
        <p
          className="mb-1 text-[11px] font-medium uppercase"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.06em' }}
        >
          Evolución histórica
        </p>
        <ResponsiveContainer width="100%" height={56}>
          <LineChart data={sparkData} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
            <Tooltip content={<ChartTooltip format="raw" />} />
            <Line
              type="monotone"
              dataKey="valor"
              name={cfg.title}
              stroke={cfg.color}
              strokeWidth={2}
              dot={{ r: 2, fill: cfg.color }}
            />
          </LineChart>
        </ResponsiveContainer>
        {/* Años y valores */}
        <div className="mt-1 grid grid-cols-5 gap-1 text-center">
          {r.anos.map((ano, idx) => (
            <div key={ano}>
              <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                {ano}
              </p>
              <p className="font-financial text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                {r.tendencia[idx]}
                {r.unidad}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ReferenceBadge({ cfg, valor }: { cfg: RatioConfig; valor: number }) {
  // Liquidez: verde si supera 1.5. Endeudamiento: amber (cerca del objetivo 65%).
  let color = 'var(--accent-amber)'
  if (cfg.key === 'liquidez' && valor > 1.5) color = 'var(--accent-green)'

  return (
    <span
      className="inline-block rounded-md px-2 py-1 text-[11px] font-medium"
      style={{
        color,
        background:
          color === 'var(--accent-green)'
            ? 'rgba(52, 200, 138, 0.12)'
            : 'rgba(245, 166, 35, 0.12)',
        border: `1px solid ${
          color === 'var(--accent-green)' ? 'rgba(52, 200, 138, 0.3)' : 'rgba(245, 166, 35, 0.3)'
        }`,
      }}
    >
      {cfg.referencia}
    </span>
  )
}
