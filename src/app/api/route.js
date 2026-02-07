import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const pembayaran = await prisma.pembayaran.findMany();
    return NextResponse.json(pembayaran);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal mengambil data pembayaran" },
      { status: 500 },
    );
  }
}
