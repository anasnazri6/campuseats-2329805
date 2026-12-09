
export function formatDailySpecialCountdown(specialEndsAt, nowMillis) {
  let endMillis = 0

  if (typeof specialEndsAt?.toMillis === 'function') {
    endMillis = specialEndsAt.toMillis()
  } else if (specialEndsAt instanceof Date) {
    endMillis = specialEndsAt.getTime()
  } else if (typeof specialEndsAt === 'string') {
    endMillis = Date.parse(specialEndsAt) || 0
  } else if (typeof specialEndsAt === 'number') {
    endMillis = specialEndsAt
  } else if (specialEndsAt?.seconds != null) {
    endMillis =
      specialEndsAt.seconds * 1000 +
      (specialEndsAt.nanoseconds || 0) / 1000000
  }

  const remaining = Math.max(0, endMillis - nowMillis)

  if (remaining <= 0) {
    return 'Special offer ended'
  }

  const totalSeconds = Math.floor(remaining / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return `${hours}h ${minutes}m ${seconds}s`
}
