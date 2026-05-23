import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type ButtonVariant = 'primary' | 'outline-white' | 'outline-primary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  onClick?: () => void
  children: React.ReactNode
  className?: string
  showArrow?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-dark font-semibold hover:bg-[#e8914a] border border-transparent',
  'outline-white': 'bg-transparent text-white font-semibold border border-white/50 hover:border-white hover:bg-white/8',
  'outline-primary': 'bg-transparent text-primary font-semibold border border-primary hover:bg-primary hover:text-white',
  ghost: 'bg-transparent text-text-muted font-medium hover:text-primary',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs rounded-md',
  md: 'px-6 py-3 text-sm rounded-md',
  lg: 'px-8 py-4 text-base rounded-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  children,
  className = '',
  showArrow = false,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  const baseClasses = `inline-flex items-center gap-2 transition-all duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={14} />}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  )
}
