import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
export async function GET(req, context) {
  const { id } = await context.params;
  const kategori = await prisma.kategori.findUnique({
    where: { id_kategori: Number(id) },
  });
  return NextResponse.json(kategori);
}

export async function DELETE(req) {
  const id = req.url.split("/").pop();
  const kategori = await prisma.kategori.deleteMany({
    where: { id_kategori: Number(id) },
  });

  console.log(id);
  return NextResponse.json({ message: "Kategori berhasil dihapus" });
}
