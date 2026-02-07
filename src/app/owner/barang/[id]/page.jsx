"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import axios from "axios";
import { ArrowLeft, ShoppingBasket } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ItemBarangPage() {
  const { id } = useParams();
  const [barang, setBarang] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    const getBarang = async () => {
      try {
        axios.get(`/api/barang/${id}`).then((res) => {
          setBarang(res.data);
          setLoading(false);
        });
      } catch (e) {
        console.log(e);
      }
    };
    getBarang();
  }, [id]);
  return (
    <section className="flex items-center justify-center w-full min-h-screen p-6 md:p-12 font-instrument-sans bg-linear-to-br from-pink-600 via-purple-700 to-purple-900">
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="lg:w-1/2 relative group h-96 lg:h-auto">
          {loading ? (
            <Skeleton className="w-full h-full rounded-3xl" />
          ) : (
            <>
              <Image
                src={barang?.photo}
                width={500}
                height={500}
                alt={barang?.nama_barang}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </>
          )}
          <Badge
            className={`absolute top-6 left-6 text-sm font-bold shadow-lg capitalize px-4 py-2 ${barang?.status_ketersediaan === "tersedia" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
          >
            {barang?.status_ketersediaan.split("_").join(" ")}
          </Badge>
        </div>

        <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-between space-y-6">
          <div>
            <span className="inline-block bg-linear-to-r from-pink-100 to-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wide px-4 py-2 rounded-full border border-purple-200">
              {barang?.kategori?.nama_kategori}
            </span>
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 leading-tight">
              {barang?.nama_barang}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              {barang?.keterangan_barang}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-linear-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200">
            <div className="flex flex-col">
              <span className="text-gray-600 text-sm font-semibold uppercase tracking-wide mb-1">
                Stok Tersedia
              </span>
              <span
                className={`text-3xl font-bold ${barang?.stok_barang > 0 ? "text-green-600" : "text-red-600"}`}
              >
                {barang?.stok_barang}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-600 text-sm font-semibold uppercase tracking-wide mb-1">
                Tanggal Exp
              </span>
              <span className="text-lg font-semibold text-gray-800">
                {new Date(barang?.exp_barang).toLocaleDateString("id-ID", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="bg-linear-to-r from-blue-500 to-purple-600 p-6 rounded-2xl text-white">
            <p className="text-sm font-semibold opacity-90 mb-2">
              Harga Produk
            </p>
            <p className="text-4xl md:text-5xl font-bold">
              Rp. {barang?.harga_barang.toLocaleString("id-ID")}
            </p>
          </div>

          <div className="text-sm text-gray-500 border-t border-gray-200 pt-4">
            <p>
              Ditambahkan:{" "}
              <span className="font-semibold text-gray-700">
                {new Date(barang?.createdAt).toLocaleString("id-ID", {
                  timeZone: "Asia/Jakarta",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              onClick={() => router.back()}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-xl transition-all duration-200 hover:shadow-lg"
            >
              <ArrowLeft /> Kembali
            </Button>
            <Button onClick={() => addToCart(barang)} className="flex-1 bg-linear-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <ShoppingBasket /> Tambah ke Keranjang
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
