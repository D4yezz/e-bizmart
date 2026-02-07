/*
  Warnings:

  - You are about to drop the column `id_pelanggan` on the `penjualan` table. All the data in the column will be lost.
  - You are about to drop the `keranjang` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `keranjang` DROP FOREIGN KEY `keranjang_id_user_fkey`;

-- DropForeignKey
ALTER TABLE `keranjang` DROP FOREIGN KEY `keranjang_kode_barang_fkey`;

-- DropForeignKey
ALTER TABLE `penjualan` DROP FOREIGN KEY `penjualan_id_pelanggan_fkey`;

-- DropIndex
DROP INDEX `penjualan_id_pelanggan_fkey` ON `penjualan`;

-- AlterTable
ALTER TABLE `penjualan` DROP COLUMN `id_pelanggan`;

-- DropTable
DROP TABLE `keranjang`;
