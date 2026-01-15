import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { new_visitor } from '@/lib/actions/links';

export async function POST(request: Request) {
  const cookieStore = await cookies();
  if (cookieStore.has('tracked_shorty')) {
    console.log('Already tracked');
    return NextResponse.json({ alreadyTracked: true });
  }

  const { slug, country, city, ip, ua } = await request.json() as {
    slug: string;
    country: string;
    city: string;
    ip: string;
    ua: string;
  }

  try {
    await new_visitor(slug, country, city, ip, ua);

    cookieStore.set('tracked_shorty', '1', {
      path: '/',
      maxAge: 60, // 1 minute for testing
      httpOnly: true,
     // secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });
console.log("Visitor tracked", { slug, country, city, ip, ua });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}