import fs from 'node:fs';
import path from 'node:path';

export interface SubscriberRecord {
  id: string;
  email: string;
  ip: string;
  location: string;
  sourceSite: string;
  userAgent: string;
  createdAt: string;
}

const TMP_FILE = path.join('/tmp', 'f0undr-subscribers.json');
const REDIS_KEY = 'f0undr:subscribers:v1';

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

export async function readSubscribers(): Promise<SubscriberRecord[]> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: 'no-store',
      });
      const data = await res.json();
      if (typeof data?.result === 'string') {
        return JSON.parse(data.result);
      }
    } catch {
      // Fallback below
    }
  }

  try {
    if (fs.existsSync(TMP_FILE)) {
      return JSON.parse(fs.readFileSync(TMP_FILE, 'utf-8'));
    }
  } catch {
    // Fallback
  }
  return [];
}

export async function addSubscriber(record: SubscriberRecord): Promise<SubscriberRecord[]> {
  const existing = await readSubscribers();
  const next = [record, ...existing.filter((item) => item.email.toLowerCase() !== record.email.toLowerCase())];

  const redis = getRedisConfig();
  if (redis) {
    try {
      await fetch(`${redis.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(JSON.stringify(next)),
      });
    } catch {
      // Continue to /tmp fallback
    }
  }

  try {
    fs.writeFileSync(TMP_FILE, JSON.stringify(next, null, 2));
  } catch {
    // Ignore read-only fs errors
  }

  return next;
}
