import { useEffect, useState } from 'react'
import { IconButton } from '@tyalau/ui/IconButton'
import { Check, Copy } from 'lucide-react'

type CopyButtonProps = {
  value: string
  label?: string
}

const COPIED_DURATION_MS = 1500

// Smaller than the library's smallest size so the button fits inside an input
const buttonStyle = { width: '1.5rem', height: '1.5rem' }

export default function CopyButton({ value, label = 'Copy to clipboard' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), COPIED_DURATION_MS)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    await navigator.clipboard.writeText(value)
    setCopied(true)
  }

  return (
    <IconButton size="sm" style={buttonStyle} aria-label={label} disabled={!value} onClick={copy}>
      {copied ? <Check /> : <Copy />}
    </IconButton>
  )
}
