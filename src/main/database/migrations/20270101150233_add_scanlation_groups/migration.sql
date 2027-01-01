CREATE TABLE `chapter_scanlation_group` (
	`chapter_id` text NOT NULL,
	`group_id` text NOT NULL,
	CONSTRAINT `chapter_to_scanlation_group` PRIMARY KEY(`chapter_id`, `group_id`),
	CONSTRAINT `fk_chapter_scanlation_group_chapter_id_chapter_chapter_id_fk` FOREIGN KEY (`chapter_id`) REFERENCES `chapter`(`chapter_id`) ON DELETE CASCADE,
	CONSTRAINT `fk_chapter_scanlation_group_group_id_scanlation_group_group_id_fk` FOREIGN KEY (`group_id`) REFERENCES `scanlation_group`(`group_id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `scanlation_group` (
	`group_id` text PRIMARY KEY,
	`name` text NOT NULL,
	`avoided_at` integer
);
