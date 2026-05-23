interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  maxWidth?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  maxWidth = '640px',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`${alignClass} mb-12`} style={{ maxWidth: align === 'center' ? maxWidth : undefined }}>
      {eyebrow && (
        <p className="eyebrow mb-3">{eyebrow}</p>
      )}
      <h2
        className="font-bold leading-tight mb-4"
        style={{
          fontSize: '36px',
          color: light ? '#ffffff' : '#1A2332',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-body leading-relaxed"
          style={{
            fontSize: '17px',
            color: light ? 'rgba(255,255,255,0.72)' : '#5C6B7A',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
