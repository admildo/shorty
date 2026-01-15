PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_visitor_table` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`linkId` text NOT NULL,
	`country` text,
	`city` text,
	`ipAddress` text,
	`userAgent` text,
	`createdAt` text DEFAULT 'datetime(''now'', ''localtime'')',
	FOREIGN KEY (`linkId`) REFERENCES `links_table`(`shortCode`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_visitor_table`("id", "linkId", "country", "city", "ipAddress", "userAgent", "createdAt") SELECT "id", "linkId", "country", "city", "ipAddress", "userAgent", "createdAt" FROM `visitor_table`;--> statement-breakpoint
DROP TABLE `visitor_table`;--> statement-breakpoint
ALTER TABLE `__new_visitor_table` RENAME TO `visitor_table`;--> statement-breakpoint
PRAGMA foreign_keys=ON;