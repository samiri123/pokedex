export class PokeCache {
  private cache = new Map<string, CacheEntry<unknown>>();
  private interval: number;
  private reapIntervalId: NodeJS.Timeout | undefined;

  constructor(interval: number) {
    this.interval = interval;
    this.reapIntervalId = setInterval(() => {
      this.reap();
    }, this.interval);
  }
  add<T>(key: string, val: T) {
    this.cache.set(key, { createdAt: Date.now(), val });
  }

  get<T>(key: string): T | undefined {
    if (!this.cache.has(key)) {
      return;
    }
    return this.cache.get(key)?.val as T;
  }

  private reap() {
    for (const [key, val] of this.cache) {
      if (Math.floor(Date.now() - val.createdAt) >= this.interval) {
        this.cache.delete(key);
      }
    }
  }

  stopReapLoop() {
    clearInterval(this.reapIntervalId);
    this.reapIntervalId = undefined;
  }
}

export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};
