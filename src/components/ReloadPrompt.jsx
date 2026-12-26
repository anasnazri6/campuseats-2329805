
import { useRegisterSW } from 'virtual:pwa-register/react'

function ReloadPrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW()

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (!offlineReady && !needRefresh) return null

  return (
    <div className="reload-prompt">
      {offlineReady && (
        <p>CampusEats is ready to work offline.</p>
      )}

      {needRefresh && (
        <div>
          <p>A new version of CampusEats is available.</p>
          <button onClick={() => updateServiceWorker(true)}>
            Reload
          </button>
        </div>
      )}

      <button onClick={close} aria-label="Close notification">
        Close
      </button>
    </div>
  )
}

export default ReloadPrompt
