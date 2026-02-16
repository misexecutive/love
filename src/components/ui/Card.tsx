import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('glass-card rounded-2xl border border-blush-100 p-5 shadow-card', className)} {...props} />
)
