import { prisma } from "@/lib/prisma";
import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";

export async function GET(req) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;
  const search = searchParams.get("search") || "";
  const kategori = searchParams.get("id_kategori");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const sortBy = searchParams.get("sortBy") || "kode_barang";
  const order = searchParams.get("order") || "asc";

  const skip = (page - 1) * limit;

  const allowedFields = [
    "kode_barang",
    "nama_barang",
    "harga_barang",
    "stok_barang",
    "createdAt",
  ];

  const safeSortBy = allowedFields.includes(sortBy) ? sortBy : "kode_barang";

  const where = {};

  // Search
  if (search) {
    where.OR = [
      {
        nama_barang: {
          contains: search,
        },
      },
      {
        keterangan_barang: {
          contains: search,
        },
      },
    ];
  }

  // Filter kategori
  if (kategori && kategori !== "all") {
    where.id_kategori = Number(kategori);
  }

  // Filter tanggal input
  if (startDate || endDate) {
    where.createdAt = {};
    if (startDate) {
      where.createdAt.gte = new Date(startDate);
    }
    if (endDate) {
      where.createdAt.lte = new Date(endDate);
    }
  }

  const [data, total] = await Promise.all([
    prisma.barang.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        [safeSortBy]: order === "desc" ? "desc" : "asc",
      },
      include: {
        kategori: {
          select: { id_kategori: true, nama_kategori: true },
        },
      },
    }),
    prisma.barang.count({ where }),
  ]);

  return NextResponse.json({
    data,
    total,
    totalPages: Math.ceil(total / limit),
  });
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
