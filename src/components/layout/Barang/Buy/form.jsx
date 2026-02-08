"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Loader2, Plus, Minus } from "lucide-react";
import PaymentDrawer from "@/components/views/payment";
import { toast } from "sonner";

export default function FormBuy({ onSuccess }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  // const [cart, setCart] = useState(null);
  const [showPaymentDrawer, setShowPaymentDrawer] = useState(false);
  const [cartItems, setCartItems] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const res = await axios.get(`/api/barang/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Gagal memuat data produk");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const increment = () => setQuantity((q) => Math.max(1, q + 1));
  const decrement = () => setQuantity((q) => Math.max(1, q - 1));

  const handleBuy = () => {
    if (!product) return toast.error("Produk tidak tersedia");

    const item = {
      kode_barang: product.kode_barang || product.id || id,
      nama_barang: product.nama_barang || product.name || "Produk",
      harga_barang: product.harga_barang || product.harga || 0,
      jumlah_barang: quantity,
    };

    setCartItems(item);
    setShowPaymentDrawer(true);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">Form Pembelian</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="animate-spin" /> Memuat...
            </div>
          ) : product ? (
            <div className="space-y-4">
              <div>
                <div className="font-semibold text-lg truncate">
                  {product.nama_barang}
                </div>
                <div className="text-sm text-gray-600">
                  Rp {product.harga_barang?.toLocaleString("id-ID") || "-"}
                </div>
              </div>

              <Separator />

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={decrement}
                  className="p-2 border rounded"
                >
                  <Minus size={16} />
                </button>
                <Input
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value || 1)))
                  }
                  className="w-20 text-center"
                />
                <button
                  type="button"
                  onClick={increment}
                  className="p-2 border rounded"
                >
                  <Plus size={16} />
                </button>
                <div className="ml-auto font-semibold">
                  Total: Rp{" "}
                  {(product.harga_barang * quantity).toLocaleString("id-ID")}
                </div>
              </div>
              <div className="flex w-full justify-between">
                <div className="flex gap-3">
                  <Button onClick={handleBuy} className="bg-blue-600">
                    Beli
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setQuantity(1);
                    }}
                  >
                    Reset
                  </Button>
                </div>
                <Button
                  variant="destructive"
                  onClick={() => window.history.back()}
                >
                  Batal
                </Button>
              </div>
            </div>
          ) : (
            <div>Produk tidak ditemukan.</div>
          )}
        </CardContent>
      </Card>

      <PaymentDrawer
        showDrawer={showPaymentDrawer}
        setShowDrawer={(v) => {
          setShowPaymentDrawer(v);
        }}
        item={product}
        setCart={setCartItems}
        onSuccess={() => {
          setShowPaymentDrawer(false);
          setCartItems([]);
          if (typeof onSuccess === "function") onSuccess();
          router.push("/barang");
        }}
        keranjang={false}
        quantity={quantity}
      />
    </>
  );
}
