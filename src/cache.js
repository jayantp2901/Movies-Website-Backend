
import { CONFIG } from "./config.js";

class LruCache {
  constructor(ttlMs, maxItems) {
    this.ttlMs = ttlMs;
    this.maxItems = maxItems;
    this.map = new Map(); 
  }

  _isExpired(entry) {
    return Date.now() > entry.expiresAt;
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;

    if (this._isExpired(entry)) {
      this.map.delete(key);
      return null;
    }

    // mark as recently used: delete + set to end of map
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }

  set(key, value) {
    const expiresAt = Date.now() + this.ttlMs;

    // if key exists, delete first to move it to end
    if (this.map.has(key)) {
      this.map.delete(key);
    }
    this.map.set(key, { value, expiresAt });

    // evict least recently used
    if (this.map.size > this.maxItems) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
  }
}

export const cache = new LruCache(CONFIG.cacheTtlMs, CONFIG.cacheMaxItems);
