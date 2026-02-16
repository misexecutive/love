import * as Switch from '@radix-ui/react-switch'
import { cn } from '../../lib/utils'

export const SwitchRoot = ({ className, ...props }: Switch.SwitchProps) => (
  <Switch.Root
    className={cn(
      'relative h-6 w-11 rounded-full bg-blush-200 data-[state=checked]:bg-love-500',
      className,
    )}
    {...props}
  >
    <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-white transition data-[state=checked]:translate-x-[22px]" />
  </Switch.Root>
)
