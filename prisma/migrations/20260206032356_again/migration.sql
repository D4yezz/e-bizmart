-- AlterTable
ALTER TABLE `penjualan` MODIFY `status` ENUM('belum_bayar', 'dalam_proses', 'selesai', 'gagal') NOT NULL DEFAULT 'belum_bayar';
