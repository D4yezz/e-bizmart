"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { Camera, Eye, Pen, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function BarangTable() {
  const [barang, setBarang] = useState([]);
  const router = useRouter();
  const getBarang = async () => {
    try {
      axios.get("/api/barang").then((res) => {
        setBarang(res.data);
      });
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    getBarang();
  }, []);
  const deleteItem = async (id) => {
    try {
      await axios.delete(`/api/barang/${id}`);
      getBarang();
      toast.success("Barang berhasil dihapus");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Table>
      <TableHeader className={"bg-white"}>
        <TableRow>
          <TableHead className={"text-center"}>No</TableHead>
          <TableHead>Kode</TableHead>
          <TableHead>Foto</TableHead>
          <TableHead>Nama Barang</TableHead>
          <TableHead>Harga</TableHead>
          <TableHead>Kategori</TableHead>
          <TableHead>Keterangan</TableHead>
          <TableHead>Stok</TableHead>
          <TableHead>Expired</TableHead>
          <TableHead>Ketersediaan</TableHead>
          <TableHead>Tanggal Input</TableHead>
          <TableHead className={"text-center"}>Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {barang.map((item, i) => (
          <TableRow key={i} className={"h-20"}>
            <TableCell className={"border-r text-center"}>{i + 1}</TableCell>
            <TableCell className={"pl-4"}>{item.kode_barang}</TableCell>
            <TableCell>
              {item.photo !== null ? (
                <Image
                  src={item.photo}
                  alt={item.nama_barang}
                  width={"70"}
                  height={"70"}
                />
              ) : (
                <Camera />
              )}
            </TableCell>
            <TableCell>{item.nama_barang}</TableCell>
            <TableCell>Rp. {item.harga_barang.toLocaleString()}</TableCell>
            <TableCell>{item.kategori.nama_kategori}</TableCell>
            <TableCell>{item.keterangan_barang}</TableCell>
            <TableCell>{item.stok_barang}</TableCell>
            <TableCell>
              {new Date(item.exp_barang).toLocaleDateString()}
            </TableCell>
            <TableCell className={"capitalize"}>
              {item.status_ketersediaan.split("_").join(" ")}
            </TableCell>
            <TableCell>
              {new Date(item.createdAt).toLocaleString("id-ID", {
                timeZone: "Asia/Jakarta",
                hour12: false,
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </TableCell>
            <TableCell
              className={"flex h-full gap-2 items-center justify-center"}
            >
              <Button
                onClick={() => router.push(`/barang/${item.kode_barang}`)}
              >
                <Eye />
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  router.push(`/admin/barang/${item.kode_barang}/edit`);
                }}
              >
                <Pen />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className={"font-instrument-sans"}>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      your account from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => deleteItem(item.kode_barang)}
                    >
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
