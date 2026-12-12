import { IconButton } from '@tyalau/ui/IconButton'
import { Popover, PopoverContent, PopoverTrigger, type PopoverContentProps, type PopoverProps } from '@tyalau/ui/Popover'

type ToggleTipProps = Omit<PopoverProps, 'children'> &
  Pick<PopoverContentProps, 'side' | 'align'> & {
    icon: React.ReactNode
    /** Accessible name of the button that opens the tip */
    label: string
    content: React.ReactNode
  }

export default function ToggleTip({ content, icon, label, side, align, ...props }: ToggleTipProps) {
  return (
    <Popover {...props}>
      <PopoverTrigger asChild>
        <IconButton size="sm" aria-label={label}>
          {icon}
        </IconButton>
      </PopoverTrigger>
      <PopoverContent side={side} align={align}>
        {content}
      </PopoverContent>
    </Popover>
  )
}
