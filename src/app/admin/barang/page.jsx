import BarangTable from "@/components/layout/Barang";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import Link from "next/link";

export default function BarangPage() {
  return (
    <section className="flex flex-col items-center min-h-screen p-8 text-white bg-linear-to-br from-pink-600 to-purple-800 font-geist-sans">
      <div className="flex justify-between w-3/4 my-8 ">
        <h1 className="text-4xl font-semibold">Halaman CRUD</h1>
        <div className="flex gap-2 items-center">
          <Link href={"/admin/kategori"}>
            <Button>Kategori Barang</Button>
          </Link>
          <Link href="/admin/barang/tambah">
            <Button>
              <CirclePlus size={18} /> Tambah Barang
            </Button>
          </Link>
        </div>
      </div>
      <div className="w-4/5">
        <BarangTable />
      </div>
    </section>
  );
}
