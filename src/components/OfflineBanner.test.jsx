import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import OfflineBanner from './OfflineBanner.jsx'

vi.mock('../hooks/useOnlineStatus.js', () => ({
  useOnlineStatus: vi.fn(),
}))

import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

describe('OfflineBanner', () => {
  it('displays a message when offline', () => {
    useOnlineStatus.mockReturnValue(false)

    render(<OfflineBanner />)

    expect(
      screen.getByText(/you are offline/i),
    ).toBeInTheDocument()
  })

  it('does not display when online', () => {
    useOnlineStatus.mockReturnValue(true)

    render(<OfflineBanner />)

    expect(
      screen.queryByText(/you are offline/i),
    ).not.toBeInTheDocument()
  })
})