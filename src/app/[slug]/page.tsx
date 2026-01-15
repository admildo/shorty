
import { headers } from 'next/headers';
import { userAgent } from 'next/server';
import { get_link_by_shortcode,new_visitor } from "@/lib/actions/links";

export default async function Page({params}: {params: Promise<{ slug: string }>}) {
  const { slug } = await params
  const link = await get_link_by_shortcode(slug)
  const headersList = await headers()
  const ua = userAgent({ headers: headersList }).browser.name || 'unknown'
 const country = headersList.get('cf-ipcountry') ?? 'XX';
  const city    = headersList.get('cf-ipcity')    ?? 'unknown';
  const ip      = headersList.get('cf-connecting-ip') ?? 'unknown';
  const referrer = headersList.get('referer') ?? headersList.get('referrer') ?? 'direct';
  

  Promise.resolve().then(async () => {
  try {
    await fetch('https://shorty.admildo68.workers.dev/api/track-visitors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, country, city, ip, ua }),
      keepalive: true, // helps on Cloudflare
    });
  } catch (e) {
    console.error(e);
  }
});


  return (<>
   <div>My Post: {link[0]?.originalUrl}</div>
   <div>Country: {country}</div>
   <div>City: {city}</div>
   <div>IP: {ip}</div>
   <div>Referrer: {referrer}</div>
  </>)
}