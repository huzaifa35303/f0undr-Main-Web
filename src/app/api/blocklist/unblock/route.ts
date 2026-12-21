import { NextRequest, NextResponse } from 'next/server';
import { CORS_HEADERS, readBlocklist, writeBlocklist } from '@/lib/blocklistStore';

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
    const id = payload?.id;
    const value = payload?.value;
    const items = await readBlocklist();
    const nextItems = items.filter((i) => (id ? i.id !== id : i.value !== value));
    await writeBlocklist(nextItems);

    return NextResponse.json({ ok: true, items: nextItems }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload' },
      { status: 400, headers: CORS_HEADERS }
    );
  }
}
