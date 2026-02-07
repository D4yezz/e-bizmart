"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AllBarang() {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);
  const getBarang = async () => {
    try {
      axios.get("/api/barang").then((res) => {
        setBarang(res.data);
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBarang();
  }, []);

  return (
    <>
      <section className="flex flex-col items-center w-full min-h-screen p-8 bg-linear-to-br from-sky-400 to-purple-800 font-instrument-sans">
        <h1 className="my-12 text-5xl font-bold text-white drop-shadow-lg">
          Semua Barang
        </h1>
        <div className="flex justify-between w-full h-fit 0 max-w-6xl gap-6">
          {barang.map((item, i) => (
            <div key={i} className="w-full">
              {loading ? (
                <Skeleton className={"h-100"} />
              ) : (
                <Card className="overflow-hidden transition-shadow duration-300 shadow-lg h-fit hover:shadow-2xl">
                  <CardHeader className="relative h-64 p-0 overflow-hidden">
                    <Image
                      src={item?.photo}
                      alt={item?.nama_barang}
                      width={100}
                      height={100}
                      fill
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                    />
                    <Badge
                      className={`absolute top-4 left-4 text-sm font-semibold capitalize shadow-lg ${item?.status_ketersediaan === "tersedia" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
                    >
                      {(item?.status_ketersediaan).split("_").join(" ")}
                    </Badge>
                    {item?.stok_barang === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <span className="text-lg font-bold text-white">
                          Stok Habis
                        </span>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardTitle className="text-xl text-gray-800 line-clamp-2">
                      {item?.nama_barang}
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600 line-clamp-2">
                      {item?.keterangan_barang}
                    </CardDescription>

                    <div className="pt-2 space-y-2 border-t border-gray-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Stok:</span>
                        <span className="font-semibold text-gray-800">
                          {item?.stok_barang} item
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Exp Date:</span>
                        <span className="font-semibold text-gray-800">
                          {new Date(item?.exp_barang).toLocaleDateString(
                            "id-ID",
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 border border-blue-200 rounded-lg bg-linear-to-r from-blue-50 to-purple-50">
                      <p className="mb-1 text-xs text-gray-600">Harga</p>
                      <p className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                        Rp. {item?.harga_barang.toLocaleString("id-ID")}
                      </p>
                    </div>

                    <p className="pt-2 text-xs text-gray-500 border-t border-gray-200">
                      Ditambahkan:{" "}
                      {new Date(item?.createdAt).toLocaleString("id-ID", {
                        timeZone: "Asia/Jakarta",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </CardContent>
                  <CardFooter className="p-4 border-t border-gray-200 bg-gray-50 space-x-4">
                    <Link
                      href={`/barang/${item.kode_barang}`}
                      className="flex items-center justify-center w-full px-4 py-2 font-semibold text-white transition-all duration-200 rounded-lg bg-linear-to-l from-blue-500 to-purple-600 hover:shadow-lg hover:-translate-y-1"
                    >
                      Lihat Detail
                    </Link>
                    <Link
                      href={`/barang/${item.kode_barang}/buy`}
                      className="flex items-center justify-center w-full px-4 py-2 font-semibold text-white transition-all duration-200 rounded-lg bg-linear-to-r from-blue-500 to-purple-600 hover:shadow-lg hover:-translate-y-1"
                    >
                      Beli Barang
                    </Link>
                  </CardFooter>
                </Card>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
