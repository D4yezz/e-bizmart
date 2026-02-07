import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();

  const barang = await prisma.detail_transaksi.create({
    data: {
      kode_barang: Number(body.kode_barang),
      id_penjualan: Number(body.id_penjualan),
      jumlah_barang: Number(body.jumlah_barang),
      harga_satuan: Number(body.harga_satuan),
      total: Number(body.total),
      updatedAt: new Date(),
      // penjualan: {
      //   connect: {
      //     id_penjualan: Number(body.id_penjualan),
      //   },
      // },
    },
  });

  return NextResponse.json({
    message: "Barang berhasil ditambahkan",
    data: barang,
  });
}
