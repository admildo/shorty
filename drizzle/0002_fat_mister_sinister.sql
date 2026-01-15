DROP INDEX "links_shortcode_unique";--> statement-breakpoint
DROP INDEX "users_table_email_unique";--> statement-breakpoint
ALTER TABLE `links_table` ALTER COLUMN "shortCode" TO "shortCode" text NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `links_shortcode_unique` ON `links_table` (`shortCode`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_table_email_unique` ON `users_table` (`email`);