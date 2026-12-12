import { useId } from 'react'
import { Flex } from '@tyalau/ui/Flex'
import { Label } from '@tyalau/ui/Label'
import { RadioCard as UiRadioCard, type RadioCardRootProps } from '@tyalau/ui/RadioCard'

type RadioCardProps = Omit<RadioCardRootProps, 'aria-labelledby'> & {
  label: string
  /** Rendered next to the label, outside the group's accessible name */
  labelAddon?: React.ReactNode
  items: {
    value: string
    title: React.ReactNode
    description?: React.ReactNode
  }[]
}

export default function RadioCard({ label, labelAddon, items, ...props }: RadioCardProps) {
  const labelId = useId()

  return (
    <Flex direction="column" gap="sm">
      <Flex align="center" gap="xs">
        <Label asChild>
          <span id={labelId}>{label}</span>
        </Label>
        {labelAddon}
      </Flex>
      <UiRadioCard.Root aria-labelledby={labelId} {...props}>
        {items.map(({ value, title, description }) => (
          <UiRadioCard.Item key={value} value={value} label={title} description={description} />
        ))}
      </UiRadioCard.Root>
    </Flex>
  )
}
