-- AlterTable
ALTER TABLE `albums` ADD COLUMN `uploaded_by_id` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `albums` ADD CONSTRAINT `albums_uploaded_by_id_fkey` FOREIGN KEY (`uploaded_by_id`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
