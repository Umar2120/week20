export interface CacheEntry {
  buffer: Buffer;
  createdAt: number;
}

const cacheByInvoice = new Map<string, CacheEntry>();
const cacheByIdempotency = new Map<string, CacheEntry>();

const DEFAULT_TTL = 1000 * 60 * 60; // 1 hour

export function getCachedInvoicePdf(invoiceId: string): Buffer | null {
  const entry = cacheByInvoice.get(invoiceId);
  if (!entry) return null;
  if (Date.now() - entry.createdAt > DEFAULT_TTL) {
    cacheByInvoice.delete(invoiceId);
    return null;
  }
  return entry.buffer;
}

export function setCachedInvoicePdf(invoiceId: string, buffer: Buffer) {
  cacheByInvoice.set(invoiceId, { buffer, createdAt: Date.now() });
}

export function getCachedByIdempotency(key: string): Buffer | null {
  const entry = cacheByIdempotency.get(key);
  if (!entry) return null;
  if (Date.now() - entry.createdAt > DEFAULT_TTL) {
    cacheByIdempotency.delete(key);
    return null;
  }
  return entry.buffer;
}

export function setCachedByIdempotency(key: string, buffer: Buffer) {
  cacheByIdempotency.set(key, { buffer, createdAt: Date.now() });
}

// Simple rate limiter (in-memory). Keyed by user email or IP.
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 5;

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const arr = rateMap.get(key) || [];
  const pruned = arr.filter((t) => now - t < WINDOW_MS);
  pruned.push(now);
  rateMap.set(key, pruned);
  return pruned.length > MAX_REQUESTS;
}

export function clearCaches() {
  cacheByInvoice.clear();
  cacheByIdempotency.clear();
  rateMap.clear();
}

export default {
  getCachedInvoicePdf,
  setCachedInvoicePdf,
  getCachedByIdempotency,
  setCachedByIdempotency,
  isRateLimited,
  clearCaches,
};
