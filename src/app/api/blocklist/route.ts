import { NextResponse } from 'next/server';
import { CORS_HEADERS, readBlocklist } from '@/lib/blocklistStore';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  const items = await readBlocklist();
  return NextResponse.json({ ok: true, items }, { headers: CORS_HEADERS });
}
