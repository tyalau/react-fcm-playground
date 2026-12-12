import { screen, fireEvent, waitFor } from '@testing-library/react'
import { Info } from 'lucide-react'
import render from '@/test-utils/render'
import ToggleTip from './index'

describe('ToggleTip', async () => {
  it('renders icon and shows popover content on click', async () => {
    const contentText = 'This is a tooltip'
    render(<ToggleTip icon={<Info data-testid="tip-icon" />} label="About this field" content={<p>{contentText}</p>} />)

    const icon = screen.getByTestId('tip-icon')
    expect(icon).toBeInTheDocument()

    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('data-state', 'closed')
    fireEvent.click(button)
    await waitFor(() => {
      expect(button).toHaveAttribute('data-state', 'open')
    })
    expect(screen.getByText(contentText)).toBeInTheDocument()
  })
})
