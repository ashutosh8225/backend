-- AlterTable
ALTER TABLE `users` ADD COLUMN `blocked_until` DATETIME(3) NULL,
    ADD COLUMN `login_attempts` INTEGER NOT NULL DEFAULT 0;
