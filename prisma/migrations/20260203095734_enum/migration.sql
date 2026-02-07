/*
  Warnings:

  - Added the required column `status` to the `penjualan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `penjualan` ADD COLUMN `status` ENUM('belum_bayar', 'dalam_proses', 'selesai', 'gagal') NOT NULL;
