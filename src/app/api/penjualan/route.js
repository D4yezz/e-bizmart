import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();

  const penjualan = await prisma.penjualan.create({
    data: {
      id_pembayaran: Number(body.id_pembayaran),
      id_user: Number(body.id_user),
      total_harga: Number(body.total_harga),
      status: "belum_bayar",
      tanggal: new Date(),
      updatedAt: new Date(),
    },
  });

  return NextResponse.json({
    message: "penjualan berhasil ditambahkan",
    data: penjualan,
  });
}
