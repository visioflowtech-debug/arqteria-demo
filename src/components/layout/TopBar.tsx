export default function TopBar() {
  return (
    <header
      className="flex items-center justify-between px-6"
      style={{
        height: 56,
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--bg-border)',
      }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span style={{ color: 'var(--text-secondary)' }}>Panel Financiero</span>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--text-primary)' }}>2024</span>
      </div>

      {/* Badge de datos de ejemplo */}
      <span
        className="rounded-md px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide"
        style={{
          color: 'var(--accent-amber)',
          background: 'rgba(245, 166, 35, 0.12)',
          border: '1px solid rgba(245, 166, 35, 0.3)',
        }}
      >
        Datos de ejemplo — Versión demo
      </span>
    </header>
  )
}
