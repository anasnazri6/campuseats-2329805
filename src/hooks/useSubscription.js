
import { useEffect, useState } from 'react'

// Reusable hook for Firestore subscriptions
export function useSubscription(subscribe, dependency, initial = null) {
  const [result, setResult] = useState({
    dependency,
    data: initial,
    loading: true,
    error: null,
  })

  useEffect(() => {
    // Wait until the required dependency is available.
    // null means this subscription does not need arguments.
    if (dependency === undefined) return

    const args = dependency === null ? [] : [dependency]

    const unsubscribe = subscribe(
      ...args,
      (value) => {
        setResult({
          dependency,
          data: value,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setResult({
          dependency,
          data: initial,
          loading: false,
          error: err.message,
        })
      }
    )

    return unsubscribe
  }, [subscribe, dependency, initial])

  const isCurrent = Object.is(result.dependency, dependency)

  return {
    data: isCurrent ? result.data : initial,
    loading: !isCurrent || result.loading,
    error: isCurrent ? result.error : null,
  }
}
