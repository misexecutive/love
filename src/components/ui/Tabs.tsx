import * as Tabs from '@radix-ui/react-tabs'
import { cn } from '../../lib/utils'

export const TabsRoot = Tabs.Root
export const TabsList = ({ className, ...props }: Tabs.TabsListProps) => (
  <Tabs.List className={cn('flex gap-2 rounded-xl bg-blush-100 p-1', className)} {...props} />
)
export const TabsTrigger = ({ className, ...props }: Tabs.TabsTriggerProps) => (
  <Tabs.Trigger
    className={cn(
      'flex-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink/70 data-[state=active]:bg-white data-[state=active]:text-love-700',
      className,
    )}
    {...props}
  />
)
export const TabsContent = Tabs.Content
