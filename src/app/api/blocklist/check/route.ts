import { NextRequest, NextResponse } from 'next/server';
import { CORS_HEADERS, normalizePhone, readBlocklist } from '@/lib/blocklistStore';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(req: NextRequest) {
  const rawIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1';
  const detectedIp = rawIp.replace(/^::ffff:/, '') === '::1' ? '127.0.0.1' : rawIp.replace(/^::ffff:/, '');

  const ip = req.nextUrl.searchParams.get('ip')?.trim() || detectedIp;
  const email = req.nextUrl.searchParams.get('email')?.trim().toLowerCase() || '';
  const phone = normalizePhone(req.nextUrl.searchParams.get('phone')?.trim() || '');
  const site = req.nextUrl.searchParams.get('site')?.trim() || '';

  const items = await readBlocklist();
  const match = items.find((item) => {
    const siteMatch = !site || item.sites.includes('all') || item.sites.includes(site);
    if (!siteMatch) return false;
    if (item.type === 'ip' && (item.value === ip || item.value === detectedIp)) return true;
    if (email && item.type === 'email' && item.value.toLowerCase() === email) return true;
    if (phone && item.type === 'phone' && normalizePhone(item.value) === phone) return true;
    return false;
  });

  return NextResponse.json(
    { blocked: Boolean(match), ip, rule: match ? { reason: 'Access denied', type: match.type } : null },
    { headers: CORS_HEADERS }
  );
}
