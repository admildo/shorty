import {
  int,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

/* ===================== USERS ===================== */

export const users_table = sqliteTable("users_table", {
  id: int().primaryKey({ autoIncrement: true }),

  name: text().notNull(),

  email: text().notNull().unique(),

  createdAt: text()
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

/* ===================== LINKS ===================== */

export const links_table = sqliteTable(
  "links_table",
  {
    id: int().primaryKey({ autoIncrement: true }),

    shortCode: text().notNull(),

    originalUrl: text().notNull(),

    userId: int()
      .notNull()
      .references(() => users_table.id, {
        onDelete: "cascade",
      }),

    createdAt: text()
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    shortCodeUnique: uniqueIndex("links_shortcode_unique").on(
      table.shortCode
    ),
  })
);

/* ===================== VISITORS ===================== */

export const visitor_table = sqliteTable("visitor_table", {
  id: int().primaryKey({ autoIncrement: true }),

  linkId: text()
    .notNull()
    .references(() => links_table.shortCode, {
      onDelete: "cascade",
    }),

  country: text(),
  city: text(),
  ipAddress: text(),
  userAgent: text(),

  createdAt: text()
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});
