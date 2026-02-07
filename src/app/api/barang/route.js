import { prisma } from "@/lib/prisma";
import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";

export async function GET() {
  const barang = await prisma.barang.findMany({
    select: {
      kode_barang: true,
      nama_barang: true,
      kategori: {
        select: {
          nama_kategori: true,
        },
      },
      harga_barang: true,
      keterangan_barang: true,
      stok_barang: true,
      exp_barang: true,
      status_ketersediaan: true,
      photo: true,
      createdAt: true,
      updatedAt: true,
    },
  });
  const safeBarang = barang.map((b) => ({
    ...b,
    harga_barang: Number(b.harga_barang),
  }));
  return NextResponse.json(safeBarang);
}

export async function POST(req) {
  const formData = await req.formData();

  const allowedStatus = ["tersedia", "tidak_tersedia"];
  const status = formData.get("status_ketersediaan");

  if (!allowedStatus.includes(status)) {
    return NextResponse.json(
      { message: "Status tidak valid" },
      { status: 400 },
    );
  }

  const file = formData.get("photo");
  let photoPath = null;

  if (file && file.size > 0) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name}`;
    const uploadPath = path.join(process.cwd(), "public/uploads", fileName);

    await writeFile(uploadPath, buffer);
    photoPath = `/uploads/${fileName}`;
  }

  const barang = await prisma.barang.create({
    data: {
      nama_barang: formData.get("nama_barang"),
      id_kategori: Number(formData.get("id_kategori")),
      harga_barang: Number(formData.get("harga_barang")),
      keterangan_barang: formData.get("keterangan_barang"),
      stok_barang: Number(formData.get("stok_barang")),
      exp_barang: new Date(formData.get("exp_barang")),
      status_ketersediaan: status,
      photo: photoPath,
      updatedAt: new Date(),
    },
  });

  return NextResponse.json({
    message: "Barang berhasil ditambahkan",
    data: barang,
  });
}

// export async function PUT(req) {
//   const formData = await req.formData();

//   const allowedStatus = ["tersedia", "tidak_tersedia"];
//   const status = formData.get("status_ketersediaan");

//   if (!allowedStatus.includes(status)) {
//     return NextResponse.json(
//       { message: "Status tidak valid" },
//       { status: 400 },
//     );
//   }

//   const barang = await prisma.barang.update({
//     where: {
//       id_barang: Number(formData.get("id_barang")),
//     },
//     data: {
//       nama_barang: formData.get("nama_barang"),
//       id_kategori: Number(formData.get("id_kategori")),
//       harga_barang: Number(formData.get("harga_barang")),
//       keterangan_barang: formData.get("keterangan_barang"),
//       stok_barang: Number(formData.get("stok_barang")),
//       exp_barang: new Date(formData.get("exp_barang")),
//       status_ketersediaan: status,
//       updatedAt: new Date(),
//     },
//   });

//   return NextResponse.json({
//     message: "Barang berhasil diubah",
//     data: barang,
//   });
// }
