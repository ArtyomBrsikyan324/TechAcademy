const STORAGE_KEY = 'techacademy-my-courses';

function getScopedStorageKey(userKey?: string | null) {
  return `${STORAGE_KEY}:${userKey?.trim() || 'guest'}`;
}

export function getEnrolledCourseIds(userKey?: string | null): string[] {
  if (typeof window === 'undefined') return [];

  try {
    const value = window.localStorage.getItem(getScopedStorageKey(userKey));
    if (!value) return [];

    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function isCourseEnrolled(courseId: string, userKey?: string | null) {
  return getEnrolledCourseIds(userKey).includes(courseId);
}

export function toggleCourseEnrollment(courseId: string, userKey?: string | null) {
  const currentIds = getEnrolledCourseIds(userKey);
  const nextIds = currentIds.includes(courseId)
    ? currentIds.filter((id) => id !== courseId)
    : [...currentIds, courseId];

  window.localStorage.setItem(getScopedStorageKey(userKey), JSON.stringify(nextIds));
  return nextIds;
}
