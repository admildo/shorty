import { eq } from "drizzle-orm";
import { db } from "../../index";
import { links_table,visitor_table } from "../../db/schema";
import { createShortCode } from "../utils";

export const create_link = async (
  original_url: string,
  user_id: number
) => {
  try {
    return await db.transaction(async (tx) => {
      // 1. Insert link (no shortcode yet)
      const [link] = await tx
        .insert(links_table)
        .values({
          originalUrl: original_url,
          shortCode: "", 
          userId: user_id,
        })
        .returning();

      if (!link?.id) {
        throw new Error("Failed to create link");
      }

      // 2. Generate shortcode using the DB id
      const shortCode: string = createShortCode(link.id)

      // 3. Update with generated shortcode
      await tx
        .update(links_table)
        .set({ shortCode })
        .where(eq(links_table.id, link.id));

      // 4. Return final object
      return {
        ...link,
        shortCode,
      };
    });
  } catch (error) {
    // Let the caller handle it
    throw error;
  }
};


export const get_link_by_shortcode = async (shortcode: string) => {
  try {
    const link = await db
      .select({
        id: links_table.id,
        originalUrl: links_table.originalUrl,
        userId: links_table.userId,
      })
      .from(links_table)
      .where(eq(links_table.shortCode, shortcode));
    return link;
  } catch (error) {
    throw error;
  }
};

export const get_links_by_user = async (user_id: number) => {
  try {
    const links = await db
      .select()
      .from(links_table)
      .where(eq(links_table.userId, user_id));
    return links;
  } catch (error) {
    throw error;
  }
};


export const delete_link = async (link_id: number) => {
  try {
    await db
      .delete(links_table)
      .where(eq(links_table.id, link_id));
  } catch (error) {
    throw error;
  }
};

export const new_visitor = async (shortLink:string, country:string, city:string, ipAddress:string, userAgent:string) => {
  try {
    await db
      .insert(visitor_table)
      .values({
        linkId: shortLink,
        country,
        city,
        ipAddress,
        userAgent,
      });
  } catch (error) {
    throw error;
  }
};