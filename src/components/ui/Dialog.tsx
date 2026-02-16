import * as Dialog from '@radix-ui/react-dialog'
import { cn } from '../../lib/utils'

export const DialogRoot = Dialog.Root
export const DialogTrigger = Dialog.Trigger
export const DialogClose = Dialog.Close

export const DialogContent = ({
  className,
  ...props
}: Dialog.DialogContentProps) => (
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 bg-black/40" />
    <Dialog.Content
      className={cn(
        'fixed left-1/2 top-1/2 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-glow',
        className,
      )}
      {...props}
    />
  </Dialog.Portal>
)

export const DialogTitle = Dialog.Title
export const DialogDescription = Dialog.Description
