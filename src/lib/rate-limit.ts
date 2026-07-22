// In-memory, per-IP rate limiter for the public form Server Action.
//
// One layer of the ROADMAP §7 defence, not the whole wall. In-memory state is
// per-instance and resets on a serverless cold start, so a determined attacker
// spread across instances slips through — that is what the honeypot, time-trap
// and server-side Zod are for. This layer cheaply stops the common case: one
// script hammering one endpoint from one IP.
//
// Raw IPs are never stored. The map is keyed on a salted SHA-256 hash, so a leak
// of process memory does not reveal who submitted (privacy + ROADMAP §7 #2).
import { createHash } from 'node:crypto'

/** Max submissions per IP per WINDOW_MS. */
const MAX_SUBMISSIONS = 3
/** Sliding window: 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000

/** hash → submission timestamps (ms) within the current window. */
const hits = new Map<string, number[]>()

/**
 * Hash an IP with IP_HASH_SALT. The salt makes the hash non-reversible by
 * rainbow table — without it the space of IPv4 addresses is small enough to
 * brute-force. Returns null when the salt is unset so callers can fail open.
 */
export function hashIp(ip: string): string | null {
  const salt = process.env.IP_HASH_SALT
  if (!salt) return null
  return createHash('sha256').update(ip + salt).digest('hex')
}

export interface RateLimitResult {
  allowed: boolean
}

/**
 * Record a submission attempt from `ip` and report whether it is within the
 * limit. Prunes timestamps older than the window on every call, so the map does
 * not grow without bound for active keys.
 *
 * Fails open (allowed) when IP_HASH_SALT is unset — a missing salt is a
 * misconfiguration that must not lock out real visitors, and the other spam
 * layers still apply. Logs a warning so it is noticed in dev.
 */
export function checkRateLimit(ip: string): RateLimitResult {
  const key = hashIp(ip)
  if (!key) {
    console.warn(
      '[rate-limit] IP_HASH_SALT is unset — rate limiting disabled (failing open). ' +
        'Set it in .env.local: openssl rand -hex 32'
    )
    return { allowed: true }
  }

  const now = Date.now()
  const cutoff = now - WINDOW_MS
  const recent = (hits.get(key) ?? []).filter((t) => t > cutoff)

  if (recent.length >= MAX_SUBMISSIONS) {
    // Persist the pruned list so the window keeps sliding correctly.
    hits.set(key, recent)
    return { allowed: false }
  }

  recent.push(now)
  hits.set(key, recent)
  return { allowed: true }
}
