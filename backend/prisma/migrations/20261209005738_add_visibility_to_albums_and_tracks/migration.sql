-- AlterTable
ALTER TABLE `albums` ADD COLUMN `is_public` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE `tracks` ADD COLUMN `is_public` BOOLEAN NOT NULL DEFAULT true;
