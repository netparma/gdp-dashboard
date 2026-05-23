type BadgeVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'surface' | 'outline'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
  mono?: boolean
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  accent: 'bg-accent/15 text-[#c47a3a]',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  surface: 'bg-surface text-text-muted border border-border',
  outline: 'bg-transparent text-white border border-white/30',
}

export default function Badge({ variant = 'surface', children, className = '', mono = false }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium ${variantStyles[variant]} ${mono ? 'font-mono' : ''} ${className}`}
    >
      {children}
    </span>
  )
}
