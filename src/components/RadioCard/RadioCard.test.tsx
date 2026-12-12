import { screen, fireEvent } from '@testing-library/react'
import render from '@/test-utils/render'
import RadioCard from './index'

describe('RadioCard', () => {
  const items = [
    { value: 'a', title: 'Option A', description: <div>Desc A</div> },
    { value: 'b', title: 'Option B' },
  ]

  it('renders label and all items', async () => {
    render(<RadioCard label="Choose one" items={items} value="a" onValueChange={() => {}} />)
    const label = await screen.findByText('Choose one')
    expect(label).toBeInTheDocument()
    expect(screen.getByText('Option A')).toBeInTheDocument()
    expect(screen.getByText('Option B')).toBeInTheDocument()
    expect(screen.getByText('Desc A')).toBeInTheDocument()
  })

  it('calls onChange when an item is clicked', async () => {
    const handleChange = vi.fn()
    render(<RadioCard label="Choose one" items={items} value="a" onValueChange={handleChange} />)
    const option = await screen.findByText('Option B')
    fireEvent.click(option)
    expect(handleChange).toHaveBeenCalled()
  })

  it('shows the correct item as checked', async () => {
    render(<RadioCard label="Choose one" items={items} value="b" onValueChange={() => {}} />)
    const inputs = await screen.findAllByRole('radio')
    expect(inputs[1]).toBeChecked()
  })

  it('names the group by its label and keeps the addon out of the name', () => {
    render(
      <RadioCard
        label="Choose one"
        labelAddon={<button type="button">More info</button>}
        items={items}
        value="a"
        onValueChange={() => {}}
      />
    )
    expect(screen.getByRole('radiogroup', { name: 'Choose one' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'More info' })).toBeInTheDocument()
  })
})
