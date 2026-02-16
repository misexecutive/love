import { type ButtonHTMLAttributes } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../lib/utils'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

const base =
  'inline-flex items-center justify-center rounded-xl font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-love-400 disabled:opacity-60'

const variants: Record<string, string> = {
  primary: 'bg-love-500 text-white shadow-card hover:bg-love-600',
  secondary: 'bg-white text-love-700 border border-love-200 hover:bg-love-50',
  ghost: 'bg-transparent text-love-700 hover:bg-love-100',
}

const sizes: Record<string, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  className,
  asChild,
  ...props
}: ButtonProps) => {
  const Component = asChild ? Slot : 'button'
  return <Component className={cn(base, variants[variant], sizes[size], className)} {...props} />
}
