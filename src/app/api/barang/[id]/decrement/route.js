import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(req) {
  const body = await req.json();
  const barang = await prisma.barang.update({
    where: { kode_barang: Number(body.id_barang) },
    data: {
      stok_barang: { decrement: Number(body.jumlah_barang) },
    },
  });

  return NextResponse.json({
    message: "Stok berkurang",
    data: barang,
  });
}
