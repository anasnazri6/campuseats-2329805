
import { describe, it, expect } from 'vitest'
import { validateCheckout } from '../validation.js'

describe('validateCheckout', () => {
  it('accepts valid checkout details', () => {
    const values = {
      name: 'Anas Nazri',
      mahallah: 'Ali',
      pickupTime: '12:00',
    }

    expect(validateCheckout(values)).toEqual({})
  })

  it('rejects missing checkout details', () => {
    const values = {
      name: '',
      mahallah: '',
      pickupTime: '',
    }

    const errors = validateCheckout(values)

    expect(errors.name).toBeDefined()
    expect(errors.mahallah).toBeDefined()
    expect(errors.pickupTime).toBeDefined()
  })

  it('rejects pickup times outside 07:00–22:00', () => {
    const values = {
      name: 'Anas Nazri',
      mahallah: 'Ali',
      pickupTime: '06:30',
    }

    const errors = validateCheckout(values)

    expect(errors.pickupTime).toBe(
      'Pickup time must be between 07:00 and 22:00.'
    )
  })
})
