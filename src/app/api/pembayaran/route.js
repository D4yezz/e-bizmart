import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const pembayaran = await prisma.pembayaran.findMany();
  return NextResponse.json(pembayaran);
}

// export async function POST(req) {
//   const formData = await req.formData();

//   const pembayaran = await prisma.pembayaran.create({
//     data: {
//       nama_pembayaran: formData.get("nama_pembayaran"),
//       updatedAt: new Date(),
//     },
//   });

//   return NextResponse.json({
//     message: "pembayaran berhasil ditambahkan",
//     data: pembayaran,
//   });
// }

// export async function PUT(req) {
//   const formData = await req.formData();
//   const pembayaran = await prisma.pembayaran.update({
//     where: {
//       id_pembayaran: Number(formData.get("id_pembayaran")),
//     },
//     data: {
//       nama_pembayaran: formData.get("nama_pembayaran"),
//       updatedAt: new Date(),
//     },
//   });

//   return NextResponse.json({
//     message: "Kategori berhasil diupdate",
//     data: kategori,
//   });
// }