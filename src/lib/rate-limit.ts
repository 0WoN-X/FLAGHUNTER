import { LRUCache } from "lru-cache";

type RateLimitOptions = {
  interval: number;
  uniqueTokenPerInterval: number;
};

export function rateLimit(options: RateLimitOptions) {
  const tokenCache = new LRUCache<string, number[]>({
    max: options.uniqueTokenPerInterval,
    ttl: options.interval,
  });

  return {
    check(
      limit: number,
      token: string
    ): {
      success: boolean;
      remaining: number;
    } {
      const now = Date.now();

      const timestamps = tokenCache.get(token) ?? [];

      const validTimestamps = timestamps.filter(
        (timestamp) => now - timestamp < options.interval
      );

      if (validTimestamps.length >= limit) {
        tokenCache.set(token, validTimestamps);

        return {
          success: false,
          remaining: 0,
        };
      }

      validTimestamps.push(now);
      tokenCache.set(token, validTimestamps);

      return {
        success: true,
        remaining: limit - validTimestamps.length,
      };
    },
  };
}