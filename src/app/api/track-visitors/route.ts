import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { new_visitor } from '@/lib/actions/links';


const ALLOWED_ORIGIN = '*';     

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    },
  });
}

export async function POST(request: Request) {
  // Add CORS headers to the actual response too!
  const responseHeaders = {
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Credentials': 'true',
  };

  const cookieStore = await cookies();

  if (cookieStore.has('tracked_shorty')) {
    console.log('Already tracked');
    return NextResponse.json({ alreadyTracked: true }, { headers: responseHeaders });
  }

  const body = await request.json();
  const { slug, country, city, ip, ua } = body as {
    slug: string;
    country: string;
    city: string;
    ip: string;
    ua: string;
  };

  try {
    await new_visitor(slug, country, city, ip, ua);

    cookieStore.set('tracked_shorty', '1', {
      path: '/',
      maxAge: 60,           // 1 minute for testing
      httpOnly: true,
      // secure: process.env.NODE_ENV === 'production',  // ← uncomment in prod!
      sameSite: 'lax',
    });

    console.log("Visitor tracked", { slug, country, city, ip, ua });

    return NextResponse.json({ success: true }, { headers: responseHeaders });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: 'Failed' },
      { status: 500, headers: responseHeaders }
    );
  }
}