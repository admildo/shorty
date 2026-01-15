DROP INDEX "links_shortcode_unique";--> statement-breakpoint
DROP INDEX "users_table_email_unique";--> statement-breakpoint
ALTER TABLE `links_table` ALTER COLUMN "createdAt" TO "createdAt" text NOT NULL DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
CREATE UNIQUE INDEX `links_shortcode_unique` ON `links_table` (`shortCode`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_table_email_unique` ON `users_table` (`email`);--> statement-breakpoint
ALTER TABLE `users_table` ALTER COLUMN "createdAt" TO "createdAt" text NOT NULL DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `visitor_table` ALTER COLUMN "createdAt" TO "createdAt" text NOT NULL DEFAULT CURRENT_TIMESTAMP;