CREATE TABLE `links_table` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`shortCode` text,
	`originalUrl` text NOT NULL,
	`userId` integer NOT NULL,
	`createdAt` text DEFAULT 'datetime(''now'', ''localtime'')',
	FOREIGN KEY (`userId`) REFERENCES `users_table`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `users_table` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`createdAt` text DEFAULT 'datetime(''now'', ''localtime'')'
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_table_email_unique` ON `users_table` (`email`);--> statement-breakpoint
CREATE TABLE `visitor_table` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`linkId` integer NOT NULL,
	`ipAddress` text NOT NULL,
	`userAgent` text,
	`createdAt` text DEFAULT 'datetime(''now'', ''localtime'')',
	FOREIGN KEY (`linkId`) REFERENCES `links_table`(`id`) ON UPDATE no action ON DELETE cascade
);
