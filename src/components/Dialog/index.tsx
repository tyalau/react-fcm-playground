import { Dialog as UiDialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@tyalau/ui/Dialog'

type DialogProps = {
  open: boolean
  title: string
  body: React.ReactNode
  footer: React.ReactNode
}

// No onOpenChange and no close button: the dialog stays open until the parent closes it
export default function Dialog({ open, title, body, footer }: DialogProps) {
  return (
    <UiDialog open={open}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogDescription asChild>
          <div>{body}</div>
        </DialogDescription>
        <DialogFooter>{footer}</DialogFooter>
      </DialogContent>
    </UiDialog>
  )
}
