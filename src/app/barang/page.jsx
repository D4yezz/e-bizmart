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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import CartSide from "@/components/views/keranjang";
import PaymentDrawer from "@/components/views/payment";
import axios from "axios";
import { ShoppingBasket, ShoppingBasketIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function AllBarang() {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const [checkout, setCheckout] = useState([]);
  const router = useRouter();
  const getBarang = async () => {
    try {
      axios.get("/api/barang").then((res) => {
        setBarang(res.data.data);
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

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(cart);
  }, []);

  const handleAddCart = async (barang) => {
    const cartLS = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cartLS.find((c) => c.kode_barang === barang.kode_barang);

    let updatedCart;

    if (existing) {
      updatedCart = cartLS.map((c) =>
        c.kode_barang === barang.kode_barang
          ? { ...c, kuantitas: c.kuantitas + 1 }
          : c,
      );
      toast.error("Barang sudah ada di keranjang");
    } else {
      updatedCart = [
        ...cartLS,
        {
          kode_barang: barang.kode_barang,
          nama_barang: barang.nama_barang,
          harga_barang: barang.harga_barang,
          stok_barang: barang.stok_barang,
          jumlah_barang: 1,
        },
      ];
      toast.success("Barang berhasil ditambahkan ke keranjang");
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (showPayment) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showPayment]);

  return (
    <>
      <section className="relative flex flex-col items-center w-full min-h-screen p-8 bg-linear-to-br from-sky-400 to-purple-800 font-instrument-sans">
        <h1 className="my-12 text-5xl font-bold text-white drop-shadow-lg">
          Semua Barang
        </h1>
        <div className="grid grid-cols-3 justify-between w-full max-w-6xl gap-6 h-fit 0">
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
                      <Tooltip>
                        <TooltipTrigger
                          className={"cursor-pointer"}
                          onClick={() =>
                            router.push(`/barang/${item?.kode_barang}`)
                          }
                        >
                          {item?.nama_barang}
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="font-instrument-sans">Detail</p>
                        </TooltipContent>
                      </Tooltip>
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
                  <CardFooter className="p-4 flex gap-2 border-t border-gray-200 bg-gray-50 h-fit">
                    {/* <Link
                      href={`/barang/${item.kode_barang}`}
                      className="flex items-center justify-center w-full px-4 py-2 text-sm font-semibold text-white transition-all duration-200 rounded-lg bg-linear-to-r from-blue-500 to-emerald-600 hover:shadow-lg hover:-translate-y-1"
                    >
                      Lihat Detail
                    </Link> */}
                    <Link
                      href={`/barang/${item.kode_barang}/buy`}
                      className="flex items-center justify-center w-full h-fit px-4 py-2 font-semibold text-white transition-all duration-200 rounded-lg bg-linear-to-r from-blue-500 to-purple-600 hover:shadow-lg hover:-translate-y-1"
                    >
                      Beli Barang
                    </Link>
                    <Button
                      onClick={() => handleAddCart(item)}
                      className="flex items-center justify-center w-fit h-10 px-4 py-2 font-semibold text-white transition-all duration-200 rounded-lg bg-linear-to-r from-blue-500 to-purple-600 hover:shadow-lg hover:-translate-y-1"
                    >
                      <ShoppingBasketIcon />
                    </Button>
                  </CardFooter>
                </Card>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={() => {
            setShowCart(true);
            setCart(cart);
          }}
          className="flex cursor-pointer items-center p-5 justify-center rounded-full bg-linear-to-br from-white to-purple-200 fixed bottom-5 right-5 text-purple-800"
        >
          <span className="absolute top-3 right-3 inline-flex items-center justify-center p-1.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
            {cart.length}
          </span>
          <ShoppingBasket size={30} />
        </button>
        <CartSide
          showCart={showCart}
          setShowCart={setShowCart}
          item={cart}
          setCart={setCart}
          setShowPayment={setShowPayment}
          setCheckout={setCheckout}
        />
        <PaymentDrawer
          showDrawer={showPayment}
          setShowDrawer={setShowPayment}
          item={cart}
          setCart={setCart}
          onSuccess={getBarang}
        />
      </section>
    </>
  );
}
