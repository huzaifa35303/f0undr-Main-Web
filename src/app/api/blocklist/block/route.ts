import { NextRequest, NextResponse } from 'next/server';
import { BlockRule, CORS_HEADERS, readBlocklist, writeBlocklist } from '@/lib/blocklistStore';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const value = String(payload?.value || '').trim();
    if (!value) {
      return NextResponse.json(
        { ok: false, error: 'Missing IP or email value' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const type: 'ip' | 'email' =
      payload?.type === 'email' || value.includes('@') ? 'email' : 'ip';
    const sites: string[] =
      Array.isArray(payload?.sites) && payload.sites.length > 0
        ? payload.sites
        : ['all'];

    const entry: BlockRule = {
      id: `blk-${Date.now()}`,
      type,
      value,
      sites,
      reason: String(payload?.reason || 'Blocked by administrator').trim(),
      blockedBy: String(payload?.blockedBy || 'API'),
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    const items = await readBlocklist();
    const nextItems = [entry, ...items.filter((i) => !(i.type === type && i.value === value))];
    await writeBlocklist(nextItems);

    return NextResponse.json({ ok: true, item: entry, items: nextItems }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload' },
      { status: 400, headers: CORS_HEADERS }
    );
  }
}
