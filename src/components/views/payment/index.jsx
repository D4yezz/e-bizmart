// "use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CreditCard,
  Wallet,
  HandshakeIcon,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

const PAYMENT_ICONS = {
  cash: Wallet,
  transfer: CreditCard,
  kredit: HandshakeIcon,
};

export default function PaymentDrawer({
  showDrawer,
  setShowDrawer,
  item = [],
  setCart,
  onSuccess,
  keranjang = true,
  quantity = 1,
}) {
  const [payments, setPayments] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const { data: session } = useSession();

  useEffect(() => {
    if (showDrawer) {
      const fetchPayments = async () => {
        try {
          setLoading(true);
          const response = await fetch("/api/pembayaran");
          const data = await response.json();
          setPayments(data);
          if (data.length > 0) {
            setSelectedPayment(data[0].id_pembayaran);
          }
        } catch (error) {
          console.error("Failed to fetch payment methods:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchPayments();
    }
  }, [showDrawer]);

  const totalHarga = Array.isArray(item)
    ? item.reduce(
        (acc, curr) =>
          acc + (curr.harga_barang || 0) * (curr.jumlah_barang || 0),
        0,
      )
    : 0;

  const handleCheckout = async () => {
    if (!selectedPayment) {
      toast.error("Pilih metode pembayaran terlebih dahulu");
      return;
    }

    try {
      setIsCheckingOut(true);

      // 1️⃣ BUAT PENJUALAN DAN SIMPAN RESULTNYA
      const penjualanRes = await axios.post("/api/penjualan", {
        id_pembayaran: selectedPayment,
        id_user: session.user.id,
        total_harga: totalHarga,
      });

      const idPenjualan = penjualanRes.data.data.id_penjualan;

      // 2️⃣ INSERT DETAIL TRANSAKSI
      if (keranjang) {
        for (const c of item) {
          await axios.post("/api/detail-transaksi", {
            kode_barang: c.kode_barang,
            id_penjualan: idPenjualan,
            jumlah_barang: c.jumlah_barang,
            harga_satuan: c.harga_barang,
            total: c.harga_barang * c.jumlah_barang,
          });
          await axios.put(`/api/barang/${c.kode_barang}/decrement`, {
            id_barang: c.kode_barang,
            jumlah_barang: c.jumlah_barang,
          });
        }
      } else {
        await axios.post("/api/detail-transaksi", {
          kode_barang: item.kode_barang,
          id_penjualan: idPenjualan,
          jumlah_barang: quantity,
          harga_satuan: item.harga_barang,
          total: item.harga_barang * quantity,
        });
        await axios.put(`/api/barang/${item.kode_barang}/decrement`, {
          id_barang: item.kode_barang,
          jumlah_barang: quantity,
        });
      }

      toast.success("Checkout berhasil!");
      setShowDrawer(false);
      setCart([]);
      localStorage.removeItem("cart");
      onSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Checkout gagal");
    } finally {
      setIsCheckingOut(false);
    }
  };

  console.log(item);

  return (
    <>
      <AnimatePresence>
        {showDrawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setShowDrawer(false)}
              className={"fixed top-0 bottom-0 left-0 right-0 bg-black/30 z-10"}
            />
            <motion.aside
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`fixed top-0 bg-white right-0 h-dvh lg:w-full md:w-[40%] w-[70%] z-20 shadow-2xl flex flex-col overflow-hidden`}
            >
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="font-bold text-lg">Pilih Metode Pembayaran</h2>
                <button
                  onClick={() => setShowDrawer(false)}
                  className="hover:bg-gray-100 p-1 rounded-md transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {/* Tampilkan data item (keranjang/barang) */}
                {keranjang ? (
                  Array.isArray(item) &&
                  item.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold mb-2 text-gray-700 text-base">
                        Daftar Barang
                      </h3>
                      <div className="space-y-2">
                        {item.map((barang, idx) => (
                          <div
                            key={barang.kode_barang || idx}
                            className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 border border-gray-200"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm truncate">
                                {barang.nama_barang}
                              </div>
                              <div className="text-xs text-gray-500">
                                Jumlah Item: {barang.jumlah_barang || 1}
                              </div>
                            </div>
                            <div className="ml-2 font-semibold text-sm text-gray-800 whitespace-nowrap">
                              Rp{" "}
                              {barang.harga_barang
                                ? barang.harga_barang.toLocaleString("id-ID")
                                : "-"}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Separator className="my-4" />
                    </div>
                  )
                ) : (
                  <div className="space-y-2 mb-6">
                    <div
                      key={item.kode_barang || idx}
                      className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 border border-gray-200"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">
                          {item.nama_barang}
                        </div>
                        <div className="text-xs text-gray-500">
                          Jumlah Item: {quantity || "ayam"}
                        </div>
                      </div>
                      <div className="ml-2 font-semibold text-sm text-gray-800 whitespace-nowrap">
                        Rp{" "}
                        {item.harga_barang
                          ? item.harga_barang.toLocaleString("id-ID")
                          : "-"}
                      </div>
                    </div>
                  </div>
                )}

                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full gap-2">
                    <Loader2 className="animate-spin" size={32} />
                    <p className="text-gray-600">Memuat metode pembayaran...</p>
                  </div>
                ) : payments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-2">
                    <p className="text-gray-600 text-center">
                      Metode pembayaran tidak tersedia saat ini
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {payments.map((payment) => {
                      const IconComponent =
                        PAYMENT_ICONS[payment.nama_pembayaran];
                      const isSelected =
                        selectedPayment === payment.id_pembayaran;
                      return (
                        <motion.div
                          key={payment.id_pembayaran}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <button
                            onClick={() =>
                              setSelectedPayment(payment.id_pembayaran)
                            }
                            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                              isSelected
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 bg-white hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`p-2 rounded-md ${
                                      isSelected ? "bg-blue-100" : "bg-gray-100"
                                    }`}
                                  >
                                    {IconComponent && (
                                      <IconComponent
                                        size={20}
                                        className={
                                          isSelected
                                            ? "text-blue-600"
                                            : "text-gray-600"
                                        }
                                      />
                                    )}
                                  </div>
                                  <div>
                                    <h3
                                      className={`font-semibold text-sm ${
                                        isSelected
                                          ? "text-blue-900"
                                          : "text-gray-900"
                                      }`}
                                    >
                                      {payment.nama_pembayaran}
                                    </h3>
                                  </div>
                                </div>
                              </div>
                              <div className="ml-2">
                                <div
                                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                    isSelected
                                      ? "border-blue-500 bg-blue-500"
                                      : "border-gray-300"
                                  }`}
                                >
                                  {isSelected && (
                                    <CheckCircle2
                                      size={16}
                                      className="text-white"
                                    />
                                  )}
                                </div>
                              </div>
                            </div>
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="border-t p-4 space-y-3">
                {totalHarga > 0 && (
                  <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-600 text-sm">
                      Total Pembayaran:
                    </span>
                    <span className="font-bold text-lg">
                      Rp {totalHarga.toLocaleString("id-ID")}
                    </span>
                  </div>
                )}

                <div className="flex w-full justify-end gap-6 mb-12">
                  <Button
                    onClick={handleCheckout}
                    disabled={
                      !selectedPayment || isCheckingOut || payments.length === 0
                    }
                    className="w-40 bg-blue-600 hover:bg-blue-700 font-semibold"
                  >
                    {isCheckingOut ? (
                      <div className="flex items-center gap-2">
                        <Loader2 size={18} className="animate-spin" />
                        Memproses...
                      </div>
                    ) : (
                      "Lanjutkan Checkout"
                    )}
                  </Button>

                  <Button
                    onClick={() => setShowDrawer(false)}
                    variant="outline"
                    className="w-40"
                  >
                    Kembali
                  </Button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
