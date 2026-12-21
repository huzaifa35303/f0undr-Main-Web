export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server';
import { CORS_HEADERS, readBlocklist } from '@/lib/blocklistStore';
import { addSubscriber, readSubscribers } from '@/lib/subscriberStore';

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

  const items = await readSubscribers();
  return NextResponse.json({ ok: true, items }, { headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const sourceSite = String(body?.sourceSite || 'f0undrteam.site').trim();
    const siteId = 'founderteam-main'.trim();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const rawIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1';
    const ip = rawIp.replace(/^::ffff:/, '') === '::1' ? '127.0.0.1' : rawIp.replace(/^::ffff:/, '');

    const city = req.headers.get('x-vercel-ip-city') ? decodeURIComponent(req.headers.get('x-vercel-ip-city')!) : '';
    const region = req.headers.get('x-vercel-ip-country-region') || '';
    const country = req.headers.get('x-vercel-ip-country') || '';
    const locationParts = [city, region, country].filter(Boolean);
    const location = locationParts.length > 0 ? locationParts.join(', ') : String(body?.location || 'Detected via IP');

    const userAgent = req.headers.get('user-agent') || 'Unknown browser';

    const rules = await readBlocklist();
    const blockedRule = rules.find((rule) => {
      const siteMatch = rule.sites.includes('all') || rule.sites.includes(siteId);
      if (!siteMatch) return false;
      if (rule.type === 'email' && rule.value.toLowerCase() === email) return true;
      if (rule.type === 'ip' && rule.value === ip) return true;
      return false;
    });

    if (blockedRule) {
      return NextResponse.json(
        { ok: false, blocked: true, rule: { reason: "Access denied" } },
        { status: 403, headers: CORS_HEADERS }
      );
    }

    const record = {
      id: `sub-${Date.now()}`,
      email,
      ip,
      location,
      sourceSite,
      userAgent,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    await addSubscriber(record);
    return NextResponse.json({ ok: true }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid subscription request.' },
      { status: 400, headers: CORS_HEADERS }
    );
  }
}
