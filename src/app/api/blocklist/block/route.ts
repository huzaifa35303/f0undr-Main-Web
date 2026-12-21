import { NextRequest, NextResponse } from 'next/server';
import { BlockRule, CORS_HEADERS, detectRuleType, normalizePhone, readBlocklist, writeBlocklist } from '@/lib/blocklistStore';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  const key = process.env.ADMIN_SITE_TOKEN
  if (!key || req.headers.get('authorization') !== 'Bearer ' + key) {
    return NextResponse.json(
      { ok: false, error: 'Access denied' },
      { status: 403 }
    )
  }

  try {
    const payload = await req.json();
    const value = String(payload?.value || '').trim();
    if (!value) {
      return NextResponse.json(
        { ok: false, error: 'Missing IP or email value' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const type = detectRuleType(value, payload?.type);
    const normalizedValue = type === 'email' ? value.toLowerCase() : type === 'phone' ? normalizePhone(value) : value;
    const sites: string[] =
      Array.isArray(payload?.sites) && payload.sites.length > 0
        ? payload.sites
        : ['all'];

    const entry: BlockRule = {
      id: `blk-${Date.now()}`,
      type,
      value: normalizedValue,
      sites,
      reason: String(payload?.reason || 'Blocked by administrator').trim(),
      blockedBy: String(payload?.blockedBy || 'API'),
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    const items = await readBlocklist();
    const nextItems = [entry, ...items.filter((i) => !(i.type === type && i.value === normalizedValue))];
    await writeBlocklist(nextItems);

    return NextResponse.json({ ok: true, item: entry, items: nextItems }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload' },
      { status: 400, headers: CORS_HEADERS }
    );
  }
}
