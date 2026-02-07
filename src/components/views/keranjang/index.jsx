import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartSide({
  showCart,
  setShowCart,
  item,
  setCart,
  setShowPayment,
  setCheckout,
}) {
  const totalHarga = item.reduce((acc, curr) => {
    return acc + curr.harga_barang * curr.jumlah_barang;
  }, 0);

  const handleIncrementQty = (kode) => {
    const updatedCart = item.map((c) =>
      c.kode_barang === kode ? { ...c, jumlah_barang: c.jumlah_barang + 1 } : c,
    );

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleDecrementQty = (kode) => {
    const updatedCart = item.map((c) =>
      c.kode_barang === kode
        ? { ...c, jumlah_barang: Math.max(1, c.jumlah_barang - 1) }
        : c,
    );

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleRemoveItem = (kode) => {
    const updatedCart = item.filter((c) => c.kode_barang !== kode);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <>
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setShowCart(false)}
              className={"fixed top-0 bottom-0 left-0 right-0 bg-black/30 z-10"}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`fixed top-0 bg-white right-0 h-dvh lg:w-[28%] md:w-[40%] w-[70%] z-20 shadow-2xl flex flex-col ${
                showCart ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800">
                  Keranjang Belanja
                </h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={24} className="text-gray-600" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                {item.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-center">
                    <div className="text-gray-500">
                      <p className="text-lg font-semibold mb-2">
                        Keranjang Kosong
                      </p>
                      <p className="text-sm">
                        Tambahkan barang untuk memulai belanja
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 space-y-4">
                    {item.map((barang, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-linear-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                      >
                        <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2">
                          {barang.nama_barang}
                        </h3>

                        <p className="text-xs text-gray-600 mb-3">
                          Harga: Rp.{" "}
                          {barang.harga_barang.toLocaleString("id-ID")}
                        </p>

                        {/* Quantity Control */}
                        <div className="flex items-center gap-2 mb-4 bg-white rounded-lg p-2 border border-gray-300">
                          <button
                            onClick={() =>
                              handleDecrementQty(barang.kode_barang)
                            }
                            className="p-1 hover:bg-gray-100 rounded transition-colors"
                          >
                            <Minus size={16} className="text-gray-600" />
                          </button>
                          <span className="flex-1 text-center font-semibold text-gray-800">
                            {barang.jumlah_barang}
                          </span>
                          <button
                            onClick={() =>
                              handleIncrementQty(barang.kode_barang)
                            }
                            className="p-1 hover:bg-gray-100 rounded transition-colors"
                          >
                            <Plus size={16} className="text-gray-600" />
                          </button>
                        </div>

                        {/* Subtotal */}
                        <div className="flex items-center justify-between mb-3 pt-3 border-t border-gray-300">
                          <span className="text-xs text-gray-600">
                            Subtotal
                          </span>
                          <span className="font-bold text-blue-600">
                            Rp.{" "}
                            {(
                              barang.harga_barang * barang.jumlah_barang
                            ).toLocaleString("id-ID")}
                          </span>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleRemoveItem(barang.kode_barang)}
                          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100 transition-colors"
                        >
                          <Trash2 size={14} />
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {item.length > 0 && (
                <div className="border-t border-gray-200 p-6 space-y-4 bg-linear-to-t from-gray-50 to-white">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Subtotal</span>
                      <span>Rp. {totalHarga.toLocaleString("id-ID")}</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                        Rp. {totalHarga.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-linear-to-r from-blue-500 to-purple-600 hover:shadow-lg text-white font-semibold py-2 h-auto"
                    onClick={() => {
                      setShowCart(false);
                      setShowPayment(true);
                      setCheckout(item);
                    }}
                    disabled={item.length === 0}
                  >
                    Lanjut ke Pembayaran
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full py-2 h-auto"
                    onClick={() => setShowCart(false)}
                  >
                    Lanjut Belanja
                  </Button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
