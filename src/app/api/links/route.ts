import {create_link} from "@/lib/actions/links";


export async function GET() {
 const link = await create_link("https://orm.drizzle.team/docs/kit-overview", 123);
 //const linkByShortcode = await get_link_by_shortcode("gIogSv5");
  return new Response(JSON.stringify(link));
}