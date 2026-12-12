import { screen, fireEvent, waitFor } from '@testing-library/react'
import render from '@/test-utils/render'
import CopyButton from './index'

describe('CopyButton', () => {
  const writeText = vi.fn().mockResolvedValue(undefined)

  beforeEach(() => {
    writeText.mockClear()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  })

  it('copies the value to the clipboard', async () => {
    render(<CopyButton value="abc123" />)

    fireEvent.click(screen.getByRole('button', { name: 'Copy to clipboard' }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith('abc123'))
  })

  it('is disabled when there is nothing to copy', () => {
    render(<CopyButton value="" />)

    expect(screen.getByRole('button', { name: 'Copy to clipboard' })).toBeDisabled()
  })
})
