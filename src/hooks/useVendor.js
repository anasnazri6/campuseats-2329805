import { useEffect, useState } from 'react'
import {
  subscribeToVendor,
  subscribeToMenu,
} from '../services/vendors.js'

export function useVendor(vendorId) {
  const [vendor, setVendor] = useState(undefined)
  const [menu, setMenu] = useState([])
  const [fromCache, setFromCache] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const stopVendor = subscribeToVendor(
      vendorId,
      setVendor,
      (err) => setError(err.message),
    )

    const stopMenu = subscribeToMenu(
      vendorId,
      (data, metadata) => {
        setMenu(data)
        setFromCache(metadata.fromCache)
      },
      (err) => setError(err.message),
    )

    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  return {
    vendor,
    menu,
    fromCache,
    loading: vendor === undefined && !error,
    error,
  }
}