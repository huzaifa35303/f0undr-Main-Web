import fs from 'node:fs';
import path from 'node:path';

export interface BlockRule {
  id: string;
  type: 'ip' | 'email' | 'phone';
  value: string;
  sites: string[];
  reason: string;
  blockedBy: string;
  createdAt: string;
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, '').replace(/^00/, '+');
}

export function detectRuleType(value: string, explicitType?: string): 'ip' | 'email' | 'phone' {
  if (explicitType === 'email' || value.includes('@')) return 'email';
  if (explicitType === 'phone') return 'phone';
  const digits = value.replace(/\D/g, '');
  if (!value.includes('.') && digits.length >= 7) return 'phone';
  return 'ip';
}

const TMP_FILE = path.join('/tmp', 'f0undr-blocklist.json');
const REDIS_KEY = 'f0undr:blocklist:v1';

const DEFAULT_RULES: BlockRule[] = [
  {
    id: 'blk-1',
    type: 'ip',
    value: '45.134.112.77',
    sites: ['founder-ai', 'founderteam-main'],
    reason: 'Automated rate-limit abuse on /api/chat',
    blockedBy: 'API',
    createdAt: '2026-11-29 13:45',
  },
  {
    id: 'blk-2',
    type: 'email',
    value: 'spam.bot@mailinator.com',
    sites: ['founder-order'],
    reason: 'Repeated invalid order submissions',
    blockedBy: 'Admin',
    createdAt: '2026-11-29 12:10',
  },
];

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

export async function readBlocklist(): Promise<BlockRule[]> {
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
    // Fallback to defaults
  }
  return DEFAULT_RULES;
}

export async function writeBlocklist(items: BlockRule[]): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      await fetch(`${redis.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(JSON.stringify(items)),
      });
    } catch {
      // Continue to /tmp fallback
    }
  }

  try {
    fs.writeFileSync(TMP_FILE, JSON.stringify(items, null, 2));
  } catch {
    // Ignore read-only fs errors
  }
}

export const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};
