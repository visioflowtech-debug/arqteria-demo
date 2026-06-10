interface SectionTitleProps {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span
          className="inline-block rounded-full"
          style={{ width: 6, height: 6, background: 'var(--accent-purple)' }}
        />
        <h2 className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-1 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
