import Pembayaran from "@/components/views/pembayaran";
import UserView from "@/components/views/userView";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4 p-8 text-white font-instrument-sans bg-linear-to-br from-pink-500 to-purple-600">
      {/* <Pembayaran /> */}

      <UserView />
      <Link
        href={"/barang"}
        className="px-8 py-2 bg-linear-to-br from-emerald-500 to-sky-700 text-white rounded-lg border-2 border-white"
      >
        Barang
      </Link>
    </main>
  );
}
