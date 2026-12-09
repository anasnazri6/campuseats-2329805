
import { describe, it, expect, vi, afterEach } from 'vitest'
import { formatDailySpecialCountdown } from '../features.js'

describe('Daily Special countdown', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('formats 2 hours and 5 minutes correctly', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-09T10:00:00'))

    const endTime = Date.now() + (2 * 60 + 5) * 60 * 1000

    expect(
      formatDailySpecialCountdown(endTime, Date.now())
    ).toBe('2h 5m 0s')
  })

  it('formats countdowns under 1 minute', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-09T10:00:00'))

    const endTime = Date.now() + 30 * 1000

    expect(
      formatDailySpecialCountdown(endTime, Date.now())
    ).toBe('0h 0m 30s')
  })

  it('shows ended message when the special has expired', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-09T10:00:00'))

    const endTime = Date.now() - 1000

    expect(
      formatDailySpecialCountdown(endTime, Date.now())
    ).toBe('Special offer ended')
  })
})

