import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const media = await prisma.media.findMany();
  return NextResponse.json(media);
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { nama_media, url } = body;

    if (!nama_media || !url) {
      return NextResponse.json(
        { success: false, message: "Data tidak lengkap" },
        { status: 400 },
      );
    }

    const media = await prisma.media.create({
      data: {
        nama_media,
        url,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Data berhasil ditambahkan",
      data: media,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Gagal menambahkan data" },
      { status: 500 },
    );
  }
}
