import { useEffect, useState } from 'react'
import { formatDailySpecialCountdown } from '../features.js'

function DailySpecial({ item, fromCache }) {
  const [countdown, setCountdown] = useState('')

  useEffect(() => {
    function updateCountdown() {
      setCountdown(
        formatDailySpecialCountdown(item.specialEndsAt, Date.now())
      )
    }

    updateCountdown()

    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [item.specialEndsAt])

  if (!item.special) return null

  if (countdown === 'Special offer ended') {
    return <p className="muted">{countdown}</p>
  }

  return (
    <>
      <p className="tag">
        Daily Special · {countdown} left
      </p>

      {fromCache && (
        <p className="muted">
          This Daily Special information may have changed while you were offline.
        </p>
      )}
    </>
  )
}

export default DailySpecial