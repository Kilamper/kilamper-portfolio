// In-memory limiter: each server instance keeps its own counters, so it only
// slows down basic abuse. Use a shared store (e.g. Redis) for strict limits.
const hits = new Map<string, number[]>()

export function isRateLimited(key: string, limit = 3, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs)

  if (recent.length >= limit) {
    hits.set(key, recent)
    return true
  }

  recent.push(now)
  hits.set(key, recent)

  if (hits.size > 1000) {
    for (const [storedKey, times] of hits) {
      if (times.every((time) => now - time >= windowMs)) hits.delete(storedKey)
    }
  }
  return false
}
