import { ClientOnly } from '@tyalau/ui/ClientOnly'
import { IconButton } from '@tyalau/ui/IconButton'
import { Skeleton } from '@tyalau/ui/Skeleton'
import { Moon, Sun } from 'lucide-react'
import { useColorMode } from '@/hooks/useColorMode'

export default function ColorModeButton() {
  const { toggleColorMode, colorMode } = useColorMode()

  return (
    <ClientOnly fallback={<Skeleton variant="circle" width={32} />}>
      <IconButton onClick={toggleColorMode} size="sm" aria-label="Toggle color mode">
        {colorMode === 'dark' ? <Moon /> : <Sun />}
      </IconButton>
    </ClientOnly>
  )
}
