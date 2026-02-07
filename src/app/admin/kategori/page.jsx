"use client";
import FormTambahKategori from "@/components/layout/Kategori/form/tambah";
import KategoriTable from "@/components/layout/Kategori";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { CirclePlus } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function KategoriPage() {
  const [showDialog, setShowDialog] = useState(false);
  const [kategori, setKategori] = useState([]);
  const getKategori = async () => {
    try {
      axios.get("/api/kategori").then((res) => {
        setKategori(res.data);
      });
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    getKategori();
  }, []);
  return (
    <section className="flex flex-col items-center h-screen p-8 text-white bg-linear-to-br from-pink-600 to-purple-800 font-geist-sans">
      <div className="flex justify-between w-3/4 my-8 ">
        <h1 className="text-4xl font-semibold">Halaman CRUD</h1>
        <Button onClick={() => setShowDialog(true)}>
          <CirclePlus size={18} /> Tambah Kategori
        </Button>
      </div>
      <div className="w-4/5 relative">
        <KategoriTable kategori={kategori} onSuccess={() => getKategori()} />
      </div>
      <AnimatePresence>
        {showDialog && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDialog(false)}
              className="fixed inset-0 bg-black/50 z-20"
            />
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ ease: "easeInOut", duration: 0.4 }}
              className="absolute mx-auto z-30 translate-y-1/2 bottom-1/2"
            >
              <FormTambahKategori
                onSuccess={() => {
                  (setShowDialog(false), getKategori());
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
