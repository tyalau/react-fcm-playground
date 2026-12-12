import { render as rtlRender } from '@testing-library/react'
import { ColorModeProvider } from '@/containers/ColorModeProvider'

export default function render(ui: React.ReactNode) {
  return rtlRender(ui, {
    wrapper: (props: React.PropsWithChildren) => <ColorModeProvider>{props.children}</ColorModeProvider>,
  })
}
