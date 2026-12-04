export const selectedCourseStorageKey = userId => `learnhub:selected-course:${userId}`

function getStorage(storage) {
  if (storage) return storage
  try {
    return globalThis.localStorage
  } catch {
    return null
  }
}

export function resolveSelectedCourse(userId, enrolledCourses, fallbackCourse, storage) {
  const available = [...new Set((enrolledCourses || []).filter(Boolean))]
  if (!available.length) return null
  const selectedStorage = getStorage(storage)
  const remembered = (() => {
    try {
      return selectedStorage?.getItem(selectedCourseStorageKey(userId)) || null
    } catch {
      return null
    }
  })()
  if (remembered && available.includes(remembered)) return remembered
  if (fallbackCourse && available.includes(fallbackCourse)) return fallbackCourse
  return available[0]
}

export function persistSelectedCourse(userId, courseTitle, storage) {
  if (!userId || !courseTitle) return
  const selectedStorage = getStorage(storage)
  try {
    selectedStorage?.setItem(selectedCourseStorageKey(userId), courseTitle)
  } catch {
    // The current selection still works for this session if storage is unavailable.
  }
}
