import { prisma } from "@/lib/prisma";
import { unlink, writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";

export async function GET(req, context) {
  const { id } = await context.params;
  const barang = await prisma.barang.findUnique({
    where: {
      kode_barang: Number(id),
    },
    select: {
      kode_barang: true,
      nama_barang: true,
      id_kategori: true,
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

  if (!barang) {
    return NextResponse.json(
      { message: "Barang tidak ditemukan" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    ...barang,
    harga_barang: Number(barang.harga_barang),
  });
}

export async function PUT(req) {
  const formData = await req.formData();

  const kode_barang = Number(formData.get("kode_barang"));
  const file = formData.get("photo");
  const allowedStatus = ["tersedia", "tidak_tersedia"];
  const status = formData.get("status_ketersediaan");

  if (!allowedStatus.includes(status)) {
    return NextResponse.json(
      { message: "Status tidak valid" },
      { status: 400 },
    );
  }
  const oldBarang = await prisma.barang.findUnique({
    where: { kode_barang },
    select: { photo: true },
  });

  let photoPath = oldBarang?.photo;

  if (file && file.size > 0) {
    if (oldBarang?.photo) {
      const oldPhoto = path.join(process.cwd(), "public", oldBarang?.photo);
      try {
        await unlink(oldPhoto);
      } catch (err) {
        console.warn("Foto lama gagal ditemukan :", err);
      }
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name}`;
    const uploadPath = path.join(process.cwd(), "public/uploads", fileName);

    await writeFile(uploadPath, buffer);
    photoPath = `/uploads/${fileName}`;
  }
  const barang = await prisma.barang.update({
    where: { kode_barang },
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
    message: "Barang berhasil diubah",
    data: barang,
  });
}

export async function DELETE(req, context) {
  const { id } = await context.params;
  const oldBarang = await prisma.barang.findUnique({
    where: { kode_barang: Number(id) },
    select: { photo: true },
  });

  if (!oldBarang) {
    return NextResponse.json(
      { message: "Barang tidak ditemukan" },
      { status: 404 },
    );
  }

  // let photoPath = oldBarang?.photo;
  if (oldBarang?.photo) {
    const oldPhoto = path.join(process.cwd(), "public", oldBarang?.photo);
    try {
      await unlink(oldPhoto);
    } catch (err) {
      console.warn("Foto lama gagal ditemukan :", err);
    }
  }
  const barang = await prisma.barang.deleteMany({
    where: { kode_barang: Number(id) },
  });

  return NextResponse.json({ message: "Barang berhasil dihapus" });
}
