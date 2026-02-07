import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const kategori = await prisma.kategori.findMany();
  return NextResponse.json(kategori);
}

export async function POST(req) {
  const formData = await req.formData();

  const kategori = await prisma.kategori.create({
    data: {
      nama_kategori: formData.get("nama_kategori"),
      updatedAt: new Date(),
    },
  });

  return NextResponse.json({
    message: "Kategori berhasil ditambahkan",
    data: kategori,
  });
}

export async function PUT(req) {
  const formData = await req.formData();
  const kategori = await prisma.kategori.update({
    where: {
      id_kategori: Number(formData.get("id_kategori")),
    },
    data: {
      nama_kategori: formData.get("nama_kategori"),
      updatedAt: new Date(),
    },
  });

  return NextResponse.json({
    message: "Kategori berhasil diupdate",
    data: kategori,
  });
}
