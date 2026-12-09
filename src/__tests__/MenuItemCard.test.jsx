
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import MenuItemCard from '../components/MenuItemCard.jsx'

vi.mock('../components/DailySpecial.jsx', () => ({
  default: () => <div>Daily Special</div>,
}))

const mockItem = {
  id: 'item-1',
  name: 'Chicken Rice',
  category: 'Main Course',
  description: 'Delicious chicken rice',
  price: 8.5,
  available: true,
  photoUrl: '',
  special: false,
}

describe('MenuItemCard', () => {
  it('displays menu item details', () => {
    render(<MenuItemCard item={mockItem} onAdd={vi.fn()} />)

    expect(screen.getByText('Chicken Rice')).toBeInTheDocument()
    expect(screen.getByText('Main Course')).toBeInTheDocument()
    expect(screen.getByText('Delicious chicken rice')).toBeInTheDocument()
    expect(screen.getByText('RM 8.50')).toBeInTheDocument()
  })

  it('calls onAdd when Add to cart is clicked', () => {
    const handleAdd = vi.fn()

    render(<MenuItemCard item={mockItem} onAdd={handleAdd} />)

    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }))

    expect(handleAdd).toHaveBeenCalledWith(mockItem)
  })

  it('disables the button when item is sold out', () => {
    const soldOutItem = {
      ...mockItem,
      available: false,
    }

    render(<MenuItemCard item={soldOutItem} onAdd={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})
