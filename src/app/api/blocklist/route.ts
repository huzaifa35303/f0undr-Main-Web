export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server';
import { CORS_HEADERS, readBlocklist } from '@/lib/blocklistStore';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(req: Request) {
  const key = process.env.ADMIN_SITE_TOKEN
  if (!key || req.headers.get('authorization') !== 'Bearer ' + key) {
    return NextResponse.json(
      { ok: false, error: 'Access denied' },
      { status: 403 }
    )
  }

  const items = await readBlocklist();
  return NextResponse.json({ ok: true, items }, { headers: CORS_HEADERS });
}
