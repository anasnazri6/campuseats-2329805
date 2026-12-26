
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function OfflineBanner() {
  const isOnline = useOnlineStatus()

  if (isOnline) return null

  return (
    <div className="offline-banner" role="status">
      You are offline. Some features may be unavailable.
    </div>
  )
}

export default OfflineBanner
